package com.narendrasir.baio.widgets;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** The phone's time or time zone was changed. */
public class ClockReceiver extends BroadcastReceiver {
  @Override public void onReceive(Context c, Intent i) {
    if (Intent.ACTION_TIME_CHANGED.equals(i.getAction()) || Intent.ACTION_TIMEZONE_CHANGED.equals(i.getAction())) Draw.refresh(c);
  }
}
