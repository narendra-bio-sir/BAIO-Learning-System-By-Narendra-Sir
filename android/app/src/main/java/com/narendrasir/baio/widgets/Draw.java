package com.narendrasir.baio.widgets;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.SystemClock;
import android.view.View;
import android.widget.RemoteViews;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;
import java.util.ArrayList;
import java.util.List;

/** The picture of each widget. */
final class Draw {
  static final Class<?>[] ALL = {ExamWidget.class, CountWidget.class, ClassWidget.class, PlanWidget.class, TimerWidget.class, FactWidget.class};
  static final long FOCUS = 25 * 60000L;
  private Draw() { }

  static void refresh(Context c) {
    AppWidgetManager m = AppWidgetManager.getInstance(c);
    for (Class<?> k : ALL) { ComponentName n = new ComponentName(c, k); if (m.getAppWidgetIds(n).length > 0) m.updateAppWidget(n, view(c, k)); }
  }

  static RemoteViews view(Context c, Class<?> k) {
    try {
      if (k == ExamWidget.class) return exam(c);
      if (k == CountWidget.class) return count(c);
      if (k == ClassWidget.class) return cls(c);
      if (k == PlanWidget.class) return plan(c);
      if (k == TimerWidget.class) return timer(c);
      return fact(c);
    } catch (JSONException e) { throw new IllegalStateException(e); }   // Data.check has read each of these values
  }

  /** A tap that opens a BAIO page (in the installed BAIO app, or the browser). */
  private static PendingIntent page(Context c, String path) {
    String url = Data.SITE + path;
    return PendingIntent.getActivity(c, url.hashCode(), new Intent(Intent.ACTION_VIEW, Uri.parse(url)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
  }
  private static PendingIntent tap(Context c, String action) {
    return PendingIntent.getBroadcast(c, 0, new Intent(c, TapReceiver.class).setAction(action), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
  }
  private static List<JSONArray> coming(JSONArray a) throws JSONException {
    List<JSONArray> out = new ArrayList<>();
    for (int i = 0; i < a.length(); i++) if (Data.gap(a.getJSONArray(i).getString(0)) >= 0) out.add(a.getJSONArray(i));
    return out;
  }
  private static void chip(Context c, RemoteViews v) {
    v.setTextViewText(R.id.cls, Data.cls(c) == 1 ? "I PUC" : "II PUC");
    v.setContentDescription(R.id.cls, "Class: " + (Data.cls(c) == 1 ? "I PUC" : "II PUC") + ". Tap to change");
    v.setOnClickPendingIntent(R.id.cls, tap(c, "cls"));
  }

  private static RemoteViews exam(Context c) throws JSONException {
    RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.w_exam);
    List<JSONArray> up = coming(Data.all(c).getJSONObject("exams").getJSONArray("" + Data.cls(c)));
    chip(c, v);
    JSONArray n = up.isEmpty() ? null : up.get(0);
    v.setTextViewText(R.id.band, Data.day(n == null ? Data.today().toString() : n.getString(0)));
    v.setTextViewText(R.id.days, n == null ? "All done" : Data.left(Data.gap(n.getString(0))));
    v.setTextViewText(R.id.title, n == null ? "No exams left" : n.getString(1));
    v.setOnClickPendingIntent(R.id.leaf, page(c, n == null ? "exam-corner.html" : n.optString(3, "exam-corner.html")));
    int[] box = {R.id.box1, R.id.box2}, t = {R.id.t1, R.id.t2}, s = {R.id.s1, R.id.s2};
    for (int i = 0; i < 2; i++) {
      JSONArray e = up.size() > i + 1 ? up.get(i + 1) : null;
      v.setViewVisibility(box[i], e == null ? View.INVISIBLE : View.VISIBLE);
      if (e == null) continue;
      v.setTextViewText(t[i], e.getString(1));
      v.setTextViewText(s[i], Data.day(e.getString(0)) + " · " + Data.left(Data.gap(e.getString(0))));
      v.setOnClickPendingIntent(box[i], page(c, e.optString(3, "exam-corner.html")));
    }
    return v;
  }

  private static RemoteViews count(Context c) throws JSONException {
    RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.w_count);
    chip(c, v);
    JSONArray g = Data.all(c).getJSONObject("goals").getJSONArray("" + Data.cls(c));
    int[] n = {R.id.n1, R.id.n2, R.id.n3}, t = {R.id.t1, R.id.t2, R.id.t3}, s = {R.id.s1, R.id.s2, R.id.s3};
    for (int i = 0; i < 3; i++) {
      JSONArray x = g.getJSONArray(i); long d = Data.gap(x.getString(0));
      v.setTextViewText(n[i], d < 0 ? "✓" : "" + d);
      v.setTextViewText(t[i], x.getString(1));
      v.setTextViewText(s[i], d < 0 ? "Over" : d == 0 ? "Today" : Data.shortDay(x.getString(0)));
    }
    v.setOnClickPendingIntent(R.id.root, page(c, "exam-corner.html"));
    return v;
  }

  private static RemoteViews cls(Context c) throws JSONException {
    RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.w_cls);
    JSONObject all = Data.all(c);
    List<JSONArray> up = coming(all.getJSONArray("classes"));
    String hol = all.getJSONObject("holidays").optString(Data.today().toString(), "");
    v.setTextViewText(R.id.head, hol.isEmpty() ? "Biology class · I PUC Sharp" : "Holiday today: " + hol);
    if (up.isEmpty()) { v.setTextViewText(R.id.title, "All revision classes are over"); v.setTextViewText(R.id.when, "Open the schedule"); }
    else {
      JSONArray n = up.get(0); long d = Data.gap(n.getString(0));
      v.setTextViewText(R.id.title, n.getString(1));
      v.setTextViewText(R.id.when, (d == 0 ? "Today" : d == 1 ? "Tomorrow" : "In " + d + " days") + ", " + Data.day(n.getString(0)) + " · " + n.getString(2));
    }
    int[] row = {R.id.row1, R.id.row2}, day = {R.id.d1, R.id.d2}, t = {R.id.t1, R.id.t2};
    for (int i = 0; i < 2; i++) {
      boolean has = up.size() > i + 1;
      v.setViewVisibility(row[i], has ? View.VISIBLE : View.GONE);
      if (has) { v.setTextViewText(day[i], Data.day(up.get(i + 1).getString(0))); v.setTextViewText(t[i], up.get(i + 1).getString(1)); }
    }
    v.setOnClickPendingIntent(R.id.root, page(c, "pu1-revision-schedule.html"));
    return v;
  }

  private static RemoteViews plan(Context c) {
    RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.w_plan);
    String on = Data.prefs(c).getString("plan" + Data.today(), "");
    int[] row = {R.id.step1, R.id.step2, R.id.step3}, box = {R.id.c1, R.id.c2, R.id.c3}; String[] name = {"Learn", "Practise", "Revise"};
    for (int i = 0; i < 3; i++) {
      boolean d = on.indexOf('1' + i) >= 0;
      v.setImageViewResource(box[i], d ? R.drawable.tick_on : R.drawable.tick_off);
      v.setContentDescription(box[i], name[i] + (d ? ", done" : ", not done"));
      v.setOnClickPendingIntent(row[i], tap(c, "plan" + (i + 1)));
    }
    v.setTextViewText(R.id.head, on.length() == 3 ? "All 3 done today" : "Today’s study plan · " + on.length() + " of 3");
    return v;
  }

  private static RemoteViews timer(Context c) {
    RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.w_timer);
    SharedPreferences p = Data.prefs(c);
    long end = p.getLong("end", 0), now = System.currentTimeMillis(), left = p.getLong("left", FOCUS);
    boolean run = end > now, done = end > 0 && !run || left == 0;
    v.setViewVisibility(R.id.tick, run ? View.VISIBLE : View.GONE);
    v.setViewVisibility(R.id.face, run ? View.GONE : View.VISIBLE);
    v.setChronometerCountDown(R.id.tick, true);
    v.setChronometer(R.id.tick, SystemClock.elapsedRealtime() + Math.max(0, end - now), null, run);
    v.setTextViewText(R.id.face, done ? "Done" : Data.clock(left));
    v.setTextViewText(R.id.state, run ? "Focus" : done ? "Take 5 minutes" : left < FOCUS ? "Paused" : "Ready");
    v.setTextViewText(R.id.go, run ? "Pause" : done ? "Again" : left < FOCUS ? "Resume" : "Start");
    v.setOnClickPendingIntent(R.id.go, tap(c, "go"));
    v.setOnClickPendingIntent(R.id.reset, tap(c, "reset"));
    return v;
  }

  private static RemoteViews fact(Context c) throws JSONException {
    RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.w_fact);
    JSONArray f = Data.all(c).getJSONArray("facts");
    long day = Data.today().toEpochDay();   // the same fact as BAIO Home shows that day
    SharedPreferences p = Data.prefs(c);
    long skip = p.getLong("factDay", 0) == day ? p.getInt("factSkip", 0) : 0;
    JSONArray x = f.getJSONArray((int) ((day + skip) % f.length()));
    v.setTextViewText(R.id.fact, x.getString(0));
    v.setTextViewText(R.id.from, x.getString(1));
    v.setOnClickPendingIntent(R.id.next, tap(c, "fact"));
    v.setOnClickPendingIntent(R.id.fact, page(c, "zone.html#daily"));
    return v;
  }
}
