package com.narendrasir.baio.widgets;

import android.app.Activity;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Intent;
import android.graphics.Typeface;
import android.net.Uri;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.ViewGroup.LayoutParams;
import android.view.WindowInsets;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

/** The app itself: each widget as it will look, with a button that adds it to the home screen. */
public class MainActivity extends Activity {
  private LinearLayout list;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    SyncJob.plan(this);
    list = new LinearLayout(this); list.setOrientation(LinearLayout.VERTICAL); list.setPadding(dp(16), dp(16), dp(16), dp(32));
    ScrollView s = new ScrollView(this); s.setBackgroundColor(getColor(R.color.page)); s.setClipToPadding(false); s.addView(list);
    s.setOnApplyWindowInsetsListener((v, i) -> { v.setPadding(i.getSystemWindowInsetLeft(), i.getSystemWindowInsetTop(), i.getSystemWindowInsetRight(), i.getSystemWindowInsetBottom()); return i; });
    setContentView(s);
  }
  @Override protected void onResume() { super.onResume(); fill(); }

  private int dp(int n) { return Math.round(n * getResources().getDisplayMetrics().density); }
  private TextView text(String s, int sp, int color, boolean bold, int top) {
    TextView t = new TextView(this); t.setText(s); t.setTextSize(sp); t.setTextColor(color); if (bold) t.setTypeface(Typeface.DEFAULT_BOLD);
    LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.WRAP_CONTENT); p.topMargin = dp(top); t.setLayoutParams(p); return t;
  }
  private TextView button(String s, View.OnClickListener l) {
    TextView t = text(s, 15, 0xFFFFFFFF, true, 10); t.setGravity(Gravity.CENTER); t.setMinHeight(dp(48)); t.setBackgroundResource(R.drawable.btn); t.setOnClickListener(l); t.setFocusable(true); return t;
  }

  private void fill() {
    AppWidgetManager m = AppWidgetManager.getInstance(this);
    boolean pin = m.isRequestPinAppWidgetSupported();
    int ink = getColor(R.color.page_ink), soft = getColor(R.color.page_soft);
    int[] names = {R.string.name_exam, R.string.name_count, R.string.name_cls, R.string.name_plan, R.string.name_timer, R.string.name_fact};
    int[] abouts = {R.string.about_exam, R.string.about_count, R.string.about_cls, R.string.about_plan, R.string.about_timer, R.string.about_fact};
    list.removeAllViews();
    list.addView(text("BAIO Widgets", 28, ink, true, 0));
    list.addView(text(pin ? "Pick a widget and add it to your home screen." : "To add one: touch and hold your home screen, tap Widgets, and find BAIO Widgets.", 15, soft, false, 4));
    for (int i = 0; i < Draw.ALL.length; i++) {
      ComponentName w = new ComponentName(this, Draw.ALL[i]);
      list.addView(text(getString(names[i]), 18, ink, true, 28));
      list.addView(text(getString(abouts[i]), 14, soft, false, 2));
      FrameLayout f = new FrameLayout(this);
      LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(Draw.ALL[i] == TimerWidget.class ? dp(180) : LayoutParams.MATCH_PARENT, dp(176)); p.topMargin = dp(10);
      f.setLayoutParams(p); f.setDescendantFocusability(ViewGroup.FOCUS_BLOCK_DESCENDANTS);
      f.addView(Draw.view(this, Draw.ALL[i]).apply(getApplicationContext(), f));
      list.addView(f);
      if (pin) list.addView(button("Add to home screen", v -> m.requestPinAppWidget(w, null, null)));
    }
    list.addView(text("Your BAIO app", 18, ink, true, 32));
    list.addView(button("Open BAIO", v -> startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(Data.SITE)))));
  }
}
