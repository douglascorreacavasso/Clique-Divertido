package br.com.cliquedivertido;
import android.app.Activity;import android.os.Bundle;import android.webkit.*;import android.view.*;import java.io.*;import java.util.*;
public class MainActivity extends Activity {
 private WebView web; private boolean locked=false; private static final String HOST="app.cliquedivertido.local";
 @Override public void onCreate(Bundle b){super.onCreate(b);web=new WebView(this);setContentView(web);WebSettings s=web.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(false);s.setAllowContentAccess(false);web.addJavascriptInterface(new Shell(),"AndroidShell");web.setWebViewClient(new WebViewClient(){
 @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return true;}
 @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){String p=r.getUrl().getPath();if(!"https".equals(r.getUrl().getScheme())||!HOST.equals(r.getUrl().getHost())||p==null||p.contains("..")||!p.matches("/(index\\.html|manifest\\.webmanifest|icone/[A-Za-z0-9._-]+)"))return new WebResourceResponse("text/plain","UTF-8",403,"Blocked",Collections.emptyMap(),new ByteArrayInputStream(new byte[0]));try{String mime=p.endsWith(".html")?"text/html":p.endsWith(".svg")?"image/svg+xml":p.endsWith(".png")?"image/png":"application/manifest+json";return new WebResourceResponse(mime,"UTF-8",getAssets().open(p.substring(1)));}catch(IOException e){return new WebResourceResponse("text/plain","UTF-8",404,"Not found",Collections.emptyMap(),new ByteArrayInputStream(new byte[0]));}}
 });web.loadUrl("https://"+HOST+"/index.html");}
 public class Shell {@JavascriptInterface public void immersive(boolean value){runOnUiThread(()->{locked=value;getWindow().getDecorView().setSystemUiVisibility(value?5894:0);});}}
 @Override public void onBackPressed(){if(!locked)super.onBackPressed();}
 @Override public void onPause(){super.onPause();web.onPause();}
 @Override public void onResume(){super.onResume();if(web!=null)web.onResume();}
 @Override public void onDestroy(){web.removeJavascriptInterface("AndroidShell");web.destroy();super.onDestroy();}
}
