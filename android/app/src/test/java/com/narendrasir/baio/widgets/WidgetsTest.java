package com.narendrasir.baio.widgets;

import static org.junit.Assert.*;
import android.content.Context;
import android.content.Intent;
import android.view.View;
import android.widget.FrameLayout;
import android.widget.TextView;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.Robolectric;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.RuntimeEnvironment;
import org.robolectric.annotation.Config;

/** Draws every widget the way a home screen does, and taps each button. */
@RunWith(RobolectricTestRunner.class) @Config(sdk = {26, 34})
public class WidgetsTest {
  Context c;
  @Before public void start() { c = RuntimeEnvironment.getApplication(); Data.prefs(c).edit().clear().commit(); }
  View draw(Class<?> k) { return Draw.view(c, k).apply(c, new FrameLayout(c)); }
  String text(View v, int id) { return ((TextView) v.findViewById(id)).getText().toString(); }
  void tap(String a) { new TapReceiver().onReceive(c, new Intent(a)); }

  @Test public void everyWidgetDraws() { for (Class<?> k : Draw.ALL) for (int n = 0; n < 2; n++) { assertNotNull(draw(k)); tap("cls"); } }
  @Test public void classSwitches() { assertEquals("II PUC", text(draw(ExamWidget.class), R.id.cls)); tap("cls"); assertEquals("I PUC", text(draw(CountWidget.class), R.id.cls)); }
  @Test public void planTicksAndUnticks() {
    tap("plan2"); assertTrue(text(draw(PlanWidget.class), R.id.head).endsWith("1 of 3"));
    tap("plan2"); assertTrue(text(draw(PlanWidget.class), R.id.head).endsWith("0 of 3"));
    tap("plan1"); tap("plan2"); tap("plan3"); assertEquals("All 3 done today", text(draw(PlanWidget.class), R.id.head));
  }
  @Test public void timerRunsPausesResets() {
    assertEquals("25:00", text(draw(TimerWidget.class), R.id.face));
    tap("go"); assertEquals("Pause", text(draw(TimerWidget.class), R.id.go));
    tap("go"); assertEquals("Resume", text(draw(TimerWidget.class), R.id.go));
    tap("reset"); assertEquals("Start", text(draw(TimerWidget.class), R.id.go));
    Data.prefs(c).edit().putLong("end", System.currentTimeMillis() - 5000).commit(); assertEquals("Done", text(draw(TimerWidget.class), R.id.face));
    tap("go"); assertEquals("Pause", text(draw(TimerWidget.class), R.id.go));
  }
  @Test public void factChanges() { String a = text(draw(FactWidget.class), R.id.fact); tap("fact"); assertNotEquals(a, text(draw(FactWidget.class), R.id.fact)); }
  @Test public void badDownloadIsRefused() {
    Data.prefs(c).edit().putString("json", "{\"exams\":{}}").commit();
    for (Class<?> k : Draw.ALL) assertNotNull(draw(k));
  }
  @Test public void noDatesLeft() {
    Data.prefs(c).edit().putString("json", "{\"exams\":{\"1\":[],\"2\":[]},\"goals\":{\"1\":[[\"2020-01-01\",\"A\"],[\"2020-01-01\",\"B\"],[\"2020-01-01\",\"C\"]],\"2\":[[\"2020-01-01\",\"A\"],[\"2020-01-01\",\"B\"],[\"2020-01-01\",\"C\"]]},\"classes\":[],\"holidays\":{},\"facts\":[[\"x\",\"y\"]]}").commit();
    assertEquals("All done", text(draw(ExamWidget.class), R.id.days)); assertEquals("Over", text(draw(CountWidget.class), R.id.s1));
    assertEquals("All revision classes are over", text(draw(ClassWidget.class), R.id.title));
  }
  @Test public void appScreenOpens() { assertNotNull(Robolectric.buildActivity(MainActivity.class).setup().get()); }
}
