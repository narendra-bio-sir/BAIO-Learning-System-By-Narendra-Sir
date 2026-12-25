package com.narendrasir.baio.widgets;

import android.content.Context;
import android.content.SharedPreferences;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.temporal.ChronoUnit;
import java.util.Locale;

/** Dates and facts: the last phone.json from the BAIO site, else the copy inside the app. And the student's choices. */
final class Data {
  static final String SITE = "https://narendra-bio-sir.github.io/BAIO-Learning-System-By-Narendra-Sir/";
  private static final String[] DAYS = {"Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"}, MONTHS = {"Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"};
  private Data() { }

  static SharedPreferences prefs(Context c) { return c.getSharedPreferences("baio", Context.MODE_PRIVATE); }

  static JSONObject all(Context c) {
    String saved = prefs(c).getString("json", null);
    if (saved != null) try { return check(saved); } catch (JSONException e) { /* use the copy inside the app */ }
    try (InputStream in = c.getAssets().open("phone.json")) { return check(read(in)); }
    catch (IOException | JSONException e) { throw new IllegalStateException(e); }
  }

  /** Refuses a file of another shape, so that a bad download never reaches a widget. */
  static JSONObject check(String text) throws JSONException {
    JSONObject o = new JSONObject(text);
    for (String k : new String[] {"1", "2"}) {
      dates(o.getJSONObject("exams").getJSONArray(k), 3);
      dates(o.getJSONObject("goals").getJSONArray(k), 2);
      if (o.getJSONObject("goals").getJSONArray(k).length() != 3) throw new JSONException("goals");
    }
    dates(o.getJSONArray("classes"), 3);
    o.getJSONObject("holidays");
    JSONArray f = o.getJSONArray("facts");
    if (f.length() == 0) throw new JSONException("facts");
    for (int i = 0; i < f.length(); i++) { f.getJSONArray(i).getString(0); f.getJSONArray(i).getString(1); }
    return o;
  }
  private static void dates(JSONArray a, int n) throws JSONException {
    for (int i = 0; i < a.length(); i++) {
      JSONArray x = a.getJSONArray(i);
      try { LocalDate.parse(x.getString(0)); } catch (java.time.format.DateTimeParseException e) { throw new JSONException("date"); }
      for (int k = 1; k < n; k++) x.getString(k);
    }
  }

  static String read(InputStream in) throws IOException {
    ByteArrayOutputStream out = new ByteArrayOutputStream(); byte[] b = new byte[8192]; int n;
    while ((n = in.read(b)) > 0) { out.write(b, 0, n); if (out.size() > 512 * 1024) throw new IOException("too large"); }
    return new String(out.toByteArray(), StandardCharsets.UTF_8);
  }

  static int cls(Context c) { return prefs(c).getInt("cls", 2); }
  static LocalDate today() { return LocalDate.now(ZoneId.of("Asia/Kolkata")); }
  static long gap(String date) { return ChronoUnit.DAYS.between(today(), LocalDate.parse(date)); }
  static String left(long n) { return n <= 0 ? "Today" : n == 1 ? "1 day" : n + " days"; }
  static String shortDay(String date) { LocalDate d = LocalDate.parse(date); return d.getDayOfMonth() + " " + MONTHS[d.getMonthValue() - 1]; }
  static String day(String date) { return DAYS[LocalDate.parse(date).getDayOfWeek().getValue() - 1] + " " + shortDay(date); }
  static String clock(long ms) { long s = Math.max(0, (ms + 500) / 1000); return String.format(Locale.US, "%02d:%02d", s / 60, s % 60); }
}
