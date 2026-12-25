package com.narendrasir.baio.widgets;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.view.View;
import android.widget.FrameLayout;
import java.io.File;
import java.io.FileOutputStream;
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
  @Test @Config(qualifiers = "w411dp-h891dp-notnight-xhdpi") public void light() throws Exception { all("light"); }
  @Test @Config(qualifiers = "w411dp-h891dp-night-xhdpi") public void dark() throws Exception { all("dark"); }
}
