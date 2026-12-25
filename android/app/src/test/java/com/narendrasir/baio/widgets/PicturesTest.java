package com.narendrasir.baio.widgets;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.text.Layout;
import android.view.View;
import android.view.ViewGroup;
import android.widget.FrameLayout;
import android.widget.TextView;
import java.io.File;
import java.io.FileOutputStream;
import java.util.ArrayList;
import java.util.List;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.Robolectric;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.annotation.Config;
import org.robolectric.annotation.GraphicsMode;

/** Pictures of every widget in a usual and in its smallest size, light and dark: app/build/pictures. */
@RunWith(RobolectricTestRunner.class) @Config(sdk = 34) @GraphicsMode(GraphicsMode.Mode.NATIVE)
public class PicturesTest {
  private void all(String mode) throws Exception {
    Context c = Robolectric.buildActivity(Activity.class).setup().get();
    new TapReceiver().onReceive(c, new Intent("plan1"));
    float d = c.getResources().getDisplayMetrics().density; int[][] size = {{349, 176}, {250, 110}};
    File dir = new File("build/pictures"); dir.mkdirs();
    for (Class<?> k : Draw.ALL) for (int i = 0; i < 2; i++) {
      int w = Math.round((k == TimerWidget.class ? (i == 0 ? 176 : 130) : size[i][0]) * d), h = Math.round(size[i][1] * d);
      FrameLayout f = new FrameLayout(c); f.addView(Draw.view(c, k).apply(c, f));
      for (int n = 0; n < 2; n++) { f.measure(View.MeasureSpec.makeMeasureSpec(w, View.MeasureSpec.EXACTLY), View.MeasureSpec.makeMeasureSpec(h, View.MeasureSpec.EXACTLY)); f.layout(0, 0, w, h); }
      Bitmap b = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888); f.draw(new Canvas(b));
      try (FileOutputStream o = new FileOutputStream(new File(dir, k.getSimpleName() + "-" + i + "-" + mode + ".png"))) { b.compress(Bitmap.CompressFormat.PNG, 100, o); }
    }
  }
  /** Words that are cut: dots at the end, lines that do not fit, or a text pushed out of the widget. */
  private void cut(View v, String where, View root, List<String> out) {
    if (v.getVisibility() != View.VISIBLE) return;
    if (v instanceof ViewGroup) for (int i = 0; i < ((ViewGroup) v).getChildCount(); i++) cut(((ViewGroup) v).getChildAt(i), where, root, out);
    if (!(v instanceof TextView) || ((TextView) v).getText().length() == 0) return;
    TextView t = (TextView) v; Layout l = t.getLayout(); String s = where + " '" + t.getText() + "' " + t.getWidth() + "x" + t.getHeight() + " at " + t.getTextSize() + ": ";
    if (l == null) { out.add(s + "not laid out"); return; }
    int dots = 0; for (int i = 0; i < l.getLineCount(); i++) dots += l.getEllipsisCount(i);
    if (dots > 0) out.add(s + "ends in dots");
    int room = t.getHeight() - t.getCompoundPaddingTop() - t.getCompoundPaddingBottom(), need = l.getLineBottom(Math.min(l.getLineCount(), t.getMaxLines()) - 1);
    if (need > room + 3) out.add(s + "needs " + need + " of " + room);
    int[] a = new int[2], b = new int[2]; t.getLocationInWindow(a); root.getLocationInWindow(b); int y = 0; for (View x = t; x != root; x = (View) x.getParent()) y += x.getTop();
    if (y + t.getHeight() > root.getHeight() + 1) out.add(s + "below the edge");
  }
  @Test @Config(qualifiers = "w411dp-h891dp-notnight-xhdpi") public void nothingIsCut() {
    List<String> out = new ArrayList<>();
    for (float font : new float[] {1f, 1.15f}) {
      Activity c = Robolectric.buildActivity(Activity.class).setup().get();
      c.getResources().getConfiguration().fontScale = font; c.getResources().getDisplayMetrics().scaledDensity = 2f * font;
      for (int cls = 0; cls < 2; cls++) {
        new TapReceiver().onReceive(c, new Intent("cls"));
        for (int[] z : new int[][] {{349, 176}, {330, 150}}) for (Class<?> k : Draw.ALL) for (int n = 0; n < (k == FactWidget.class ? 92 : 1); n++) {
          if (k == FactWidget.class) new TapReceiver().onReceive(c, new Intent("fact"));
          int w = (k == TimerWidget.class ? 160 : z[0]) * 2, h = z[1] * 2; FrameLayout f = new FrameLayout(c); f.addView(Draw.view(c, k).apply(c, f));
          for (int i = 0; i < 2; i++) { f.measure(View.MeasureSpec.makeMeasureSpec(w, View.MeasureSpec.EXACTLY), View.MeasureSpec.makeMeasureSpec(h, View.MeasureSpec.EXACTLY)); f.layout(0, 0, w, h); }
          cut(f, k.getSimpleName() + " " + z[0] + "x" + z[1] + " font " + font, f, out);
        }
      }
    }
    out = new ArrayList<>(new java.util.TreeSet<>(out));
    if (!out.isEmpty()) throw new AssertionError(out.size() + " cut texts:\nCUT " + String.join("\nCUT ", out));
  }
  @Test @Config(qualifiers = "w411dp-h891dp-notnight-xhdpi") public void light() throws Exception { all("light"); }
  @Test @Config(qualifiers = "w411dp-h891dp-night-xhdpi") public void dark() throws Exception { all("dark"); }
}
