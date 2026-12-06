package __PKG__

import android.annotation.SuppressLint
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.view.WindowManager
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat

/**
 * Hosts __TITLE__ (assets/index.html) in a full-screen WebView.
 * Progress is kept in the WebView's localStorage, which persists between launches.
 * WebUpdater swaps in newer game files from the website; the HubAndroid bridge lets the
 * page show "new version" and "update ready" notes (see the games site's shared/hub.js).
 */
class MainActivity : ComponentActivity() {
    private lateinit var web: WebView
    private lateinit var updater: WebUpdater

    private val versionName: String by lazy { packageManager.getPackageInfo(packageName, 0).versionName ?: "" }
    private val versionCode: Long by lazy {
        val i = packageManager.getPackageInfo(packageName, 0)
        if (Build.VERSION.SDK_INT >= 28) i.longVersionCode else @Suppress("DEPRECATION") i.versionCode.toLong()
    }

    inner class Bridge {
        @JavascriptInterface fun appVersion(): String = versionName
        @JavascriptInterface fun updateWaiting(): Boolean = updater.waiting
        @JavascriptInterface fun openUrl(url: String) {
            if (url.startsWith("https://")) runOnUiThread { openOutside(url) }
        }
        @JavascriptInterface fun applyUpdate() {
            runOnUiThread { updater.activate(); web.reload() }
        }
    }

    private fun openOutside(url: String) {
        try { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url))) } catch (e: Exception) { }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        WindowCompat.setDecorFitsSystemWindows(window, false)
        WindowInsetsControllerCompat(window, window.decorView).apply {
            hide(WindowInsetsCompat.Type.systemBars())
            systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        }

        updater = WebUpdater(this, "__GAME__", versionCode).also { it.prepare() }

        web = WebView(this).apply {
            setBackgroundColor(Color.parseColor("__BG__"))
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true          // localStorage = save game
            settings.mediaPlaybackRequiresUserGesture = false
            settings.setSupportZoom(false)
            settings.builtInZoomControls = false
            settings.textZoom = 100                    // ignore system font scaling for the board UI
            isVerticalScrollBarEnabled = false
            overScrollMode = WebView.OVER_SCROLL_NEVER
            webViewClient = object : WebViewClient() {
                override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? =
                    updater.intercept(request.url)
                // links to the web (like the games site) open in the browser, not inside the game
                override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                    val s = request.url.scheme
                    if (s == "http" || s == "https") { openOutside(request.url.toString()); return true }
                    return false
                }
            }
            webChromeClient = WebChromeClient()
            addJavascriptInterface(Bridge(), "HubAndroid")
        }
        setContentView(web)
        if (savedInstanceState != null) web.restoreState(savedInstanceState)
        else web.loadUrl("file:///android_asset/index.html")

        updater.checkInBackground {
            runOnUiThread { web.evaluateJavascript("window.HUB && HUB.updateReady && HUB.updateReady()", null) }
        }

        // Back button: the scoreboard closes first, then the game handles it (dialogs, pause menu).
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                web.evaluateJavascript("((window.HUB && HUB.back()) || (window.__BACK__ && window.__BACK__())) ? 'y' : 'n'") { r ->
                    if (r?.contains("y") != true) finish()
                }
            }
        })
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        web.saveState(outState)
    }

    override fun onPause() { super.onPause(); web.onPause() }
    override fun onResume() { super.onResume(); web.onResume() }
    override fun onDestroy() { web.destroy(); super.onDestroy() }
}
