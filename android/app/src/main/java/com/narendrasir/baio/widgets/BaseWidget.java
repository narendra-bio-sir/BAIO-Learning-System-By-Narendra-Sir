package com.narendrasir.baio.widgets;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;

/** Each widget: Android asks for a new picture every 30 minutes, and after each tap. */
public abstract class BaseWidget extends AppWidgetProvider {
  @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
    for (int id : ids) m.updateAppWidget(id, Draw.view(c, getClass()));
    SyncJob.plan(c);
  }
}
