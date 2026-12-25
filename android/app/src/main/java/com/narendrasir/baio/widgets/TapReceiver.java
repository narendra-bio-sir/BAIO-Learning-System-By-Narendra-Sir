package com.narendrasir.baio.widgets;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;

/** A tap on a widget's button: saves the choice, then draws the widgets again. */
public class TapReceiver extends BroadcastReceiver {
  @Override public void onReceive(Context c, Intent i) {
    String a = i.getAction() == null ? "" : i.getAction();
    SharedPreferences p = Data.prefs(c); SharedPreferences.Editor e = p.edit();
    long now = System.currentTimeMillis(), end = p.getLong("end", 0), left = p.getLong("left", Draw.FOCUS);
    if (a.equals("cls")) e.putInt("cls", Data.cls(c) == 1 ? 2 : 1);
    else if (a.startsWith("plan")) {
      String key = "plan" + Data.today(), on = p.getString(key, ""), s = a.substring(4);
      for (String k : p.getAll().keySet()) if (k.startsWith("plan") && !k.equals(key)) e.remove(k);
      e.putString(key, on.contains(s) ? on.replace(s, "") : on + s);
    } else if (a.equals("fact")) {
      long day = Data.today().toEpochDay();
      e.putInt("factSkip", (p.getLong("factDay", 0) == day ? p.getInt("factSkip", 0) : 0) + 1).putLong("factDay", day);
    } else if (a.equals("reset")) { e.putLong("end", 0).putLong("left", Draw.FOCUS); alarm(c, 0); }
    else if (a.equals("go")) {
      if (end > now) { e.putLong("left", end - now).putLong("end", 0); alarm(c, 0); }
      else { long run = end > 0 || left == 0 ? Draw.FOCUS : left; e.putLong("end", now + run).putLong("left", run); alarm(c, now + run); }
    }
    e.commit();
    Draw.refresh(c);
  }

  /** Draws "Done" when the time is up. Android can bring it a little late. */
  private static void alarm(Context c, long at) {
    PendingIntent p = PendingIntent.getBroadcast(c, 0, new Intent(c, TapReceiver.class).setAction("end"), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    AlarmManager m = c.getSystemService(AlarmManager.class);
    if (at == 0) m.cancel(p); else m.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at + 500, p);
  }
}
