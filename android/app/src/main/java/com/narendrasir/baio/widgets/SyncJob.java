package com.narendrasir.baio.widgets;

import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import org.json.JSONException;

/** Once a day, with internet: the newest dates and facts from the BAIO site. Sends nothing about the student. */
public class SyncJob extends JobService {
  static void plan(Context c) {
    JobScheduler s = c.getSystemService(JobScheduler.class);
    if (s.getPendingJob(1) == null) s.schedule(new JobInfo.Builder(1, new ComponentName(c, SyncJob.class)).setPeriodic(24 * 3600000L).setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).build());
  }

  @Override public boolean onStartJob(JobParameters p) {
    new Thread(() -> {
      try {
        HttpURLConnection h = (HttpURLConnection) new URL(Data.SITE + "widgets/phone.json").openConnection();
        h.setConnectTimeout(15000); h.setReadTimeout(15000);
        try (InputStream in = h.getInputStream()) {
          if (h.getResponseCode() == 200) { String text = Data.read(in); Data.check(text); Data.prefs(this).edit().putString("json", text).commit(); Draw.refresh(this); }
        } finally { h.disconnect(); }
      } catch (IOException | JSONException e) { /* keep the last good data; the next day tries again */ }
      jobFinished(p, false);
    }).start();
    return true;
  }
  @Override public boolean onStopJob(JobParameters p) { return false; }
}
