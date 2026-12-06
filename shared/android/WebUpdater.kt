package __PKG__

import android.content.Context
import android.net.Uri
import android.webkit.WebResourceResponse
import org.json.JSONObject
import java.io.File
import java.io.FileInputStream
import java.io.InputStream
import java.net.HttpURLConnection
import java.net.URL
import java.security.MessageDigest

/**
 * Keeps the game's web files (index.html, scripts, fonts) up to date without a new APK.
 *
 * The site has play/<game>/manifest.json: a content number, the oldest app version that can run
 * it (minApp), and every file with its SHA-256. When the site has newer content than the app,
 * the files are downloaded into filesDir/web/v<content>, checked, and used from the next start
 * (or straight away if the player taps Restart). The page keeps its file:///android_asset/
 * address, so its saved progress (localStorage) is untouched: requests are just answered from
 * the downloaded copy instead of the built-in one.
 */
class WebUpdater(private val ctx: Context, private val game: String, private val appVersionCode: Long) {
    private val base = File(ctx.filesDir, "web")
    private val pointer = File(base, "current")
    private val site = "https://devliquid.github.io/games/play/$game/"
    private val bundled = readContent(ctx.assets.open("version.json"))

    @Volatile var active: File? = null; private set
    @Volatile var waiting = false; private set

    /** Pick the newest usable copy at start-up. */
    fun prepare() {
        val dir = pointer.takeIf { it.isFile }?.readText()?.trim()?.let { File(base, it) }
        if (dir != null && dir.isDirectory && usable(dir)) active = dir
        else active = null
    }

    private fun usable(dir: File): Boolean = try {
        val v = JSONObject(File(dir, "version.json").readText())
        v.optInt("content") > bundled && v.optLong("minApp", 0) <= appVersionCode
    } catch (e: Exception) { false }

    private fun readContent(s: InputStream): Int = try { s.use { JSONObject(it.readBytes().decodeToString()).optInt("content") } } catch (e: Exception) { 0 }

    private fun contentOf(dir: File?): Int = if (dir == null) bundled else try { JSONObject(File(dir, "version.json").readText()).optInt("content") } catch (e: Exception) { bundled }

    /** Switch to the downloaded copy now (the page reloads afterwards). */
    fun activate() { prepare(); waiting = false }

    /** Answer a request from the downloaded copy, if there is one and it has the file. */
    fun intercept(uri: Uri): WebResourceResponse? {
        val dir = active ?: return null
        if (uri.scheme != "file") return null
        val path = uri.path ?: return null
        if (!path.startsWith("/android_asset/")) return null
        val rel = path.removePrefix("/android_asset/")
        if (rel.isEmpty() || rel.contains("..")) return null
        val f = File(dir, rel)
        if (!f.isFile) return null
        return WebResourceResponse(mime(rel), if (isText(rel)) "utf-8" else null, FileInputStream(f))
    }

    /** Look for newer files on the site; calls ready() if a new copy was downloaded. */
    fun checkInBackground(ready: () -> Unit) {
        Thread {
            try {
                val m = JSONObject(fetch(site + "manifest.json?t=" + System.currentTimeMillis()).decodeToString())
                val content = m.getInt("content")
                val have = maxOf(contentOf(active), contentOf(pointer.takeIf { it.isFile }?.readText()?.trim()?.let { File(base, it) }))
                if (content <= have || m.optLong("minApp", 0) > appVersionCode) return@Thread
                val tmp = File(base, "tmp-v$content"); tmp.deleteRecursively(); tmp.mkdirs()
                val files = m.getJSONArray("files")
                for (i in 0 until files.length()) {
                    val e = files.getJSONObject(i)
                    val rel = e.getString("path"); val sha = e.getString("sha256")
                    if (rel.contains("..") || rel.startsWith("/")) throw IllegalStateException("bad path")
                    val bytes = localCopy(rel, sha) ?: fetch(site + rel.split('/').joinToString("/") { Uri.encode(it) })
                    if (sha256(bytes) != sha) throw IllegalStateException("checksum $rel")
                    val out = File(tmp, rel); out.parentFile?.mkdirs(); out.writeBytes(bytes)
                }
                val dir = File(base, "v$content"); dir.deleteRecursively()
                if (!tmp.renameTo(dir)) throw IllegalStateException("rename")
                pointer.writeText("v$content")
                // tidy up old copies, but never the one the page is using right now
                base.listFiles()?.forEach { if (it.isDirectory && it != dir && it != active) it.deleteRecursively() }
                waiting = true
                ready()
            } catch (e: Exception) {
                // offline or the site is busy: try again next time
            }
        }.start()
    }

    // a file we already have (in use now or built in) needn't be downloaded again
    private fun localCopy(rel: String, sha: String): ByteArray? {
        active?.let { val f = File(it, rel); if (f.isFile) { val b = f.readBytes(); if (sha256(b) == sha) return b } }
        return try { ctx.assets.open(rel).use { it.readBytes() }.takeIf { sha256(it) == sha } } catch (e: Exception) { null }
    }

    private fun fetch(url: String): ByteArray {
        val c = URL(url).openConnection() as HttpURLConnection
        c.connectTimeout = 10000; c.readTimeout = 20000; c.useCaches = false
        c.setRequestProperty("Cache-Control", "no-cache")
        try {
            if (c.responseCode != 200) throw IllegalStateException("HTTP ${c.responseCode}")
            return c.inputStream.use { it.readBytes() }
        } finally { c.disconnect() }
    }

    private fun sha256(b: ByteArray) = MessageDigest.getInstance("SHA-256").digest(b).joinToString("") { "%02x".format(it) }
    private fun isText(p: String) = p.substringAfterLast('.') in setOf("html", "js", "css", "json", "svg", "txt")
    private fun mime(p: String) = when (p.substringAfterLast('.').lowercase()) {
        "html" -> "text/html"; "js" -> "application/javascript"; "css" -> "text/css"; "json" -> "application/json"
        "svg" -> "image/svg+xml"; "png" -> "image/png"; "jpg", "jpeg" -> "image/jpeg"; "webp" -> "image/webp"
        "ttf" -> "font/ttf"; "woff2" -> "font/woff2"; "mp3" -> "audio/mpeg"; "ogg" -> "audio/ogg"; "txt" -> "text/plain"
        else -> "application/octet-stream"
    }
}
