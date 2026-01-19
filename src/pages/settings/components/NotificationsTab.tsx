import { Save, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../../../components/ui/button";
import { Switch } from "../../../components/ui/switch";
import {
  useNotificationPreferences,
  useUpdateNotificationPreferences,
} from "../../../hooks/useSettings";

interface NotificationItem {
  key: keyof NotificationPreferences;
  label: string;
  description: string;
}

const notificationItems: NotificationItem[] = [
  {
    key: "email_notifications",
    label: "Email Notifications",
    description: "Receive email updates about important activities",
  },
  {
    key: "new_enrollment_alerts",
    label: "New Enrollment Alerts",
    description: "Get notified when a new student enrolls",
  },
  {
    key: "payment_notifications",
    label: "Payment Notifications",
    description: "Alerts for successful and failed payments",
  },
  {
    key: "course_completion_alerts",
    label: "Course Completion Alerts",
    description: "Notifications when students complete courses",
  },
  {
    key: "weekly_reports",
    label: "Weekly Reports",
    description: "Receive weekly summary of platform activity",
  },
  {
    key: "event_reminders",
    label: "Event Reminders",
    description: "Get reminded about upcoming events",
  },
  {
    key: "in_app_notifications",
    label: "In-App Notifications",
    description: "Show notifications within the application",
  },
];

type NotificationPreferences = {
  email_notifications: boolean;
  new_enrollment_alerts: boolean;
  payment_notifications: boolean;
  course_completion_alerts: boolean;
  weekly_reports: boolean;
  event_reminders: boolean;
  in_app_notifications: boolean;
};

export default function NotificationsTab() {
  const { data: preferences, isLoading } = useNotificationPreferences();
  const updatePreferences = useUpdateNotificationPreferences();

  const [localPreferences, setLocalPreferences] = useState<NotificationPreferences>({
    email_notifications: true,
    new_enrollment_alerts: true,
    payment_notifications: true,
    course_completion_alerts: false,
    weekly_reports: true,
    event_reminders: true,
    in_app_notifications: true,
  });

  const [hasChanges, setHasChanges] = useState(false);

  // Update local state when data loads
  useEffect(() => {
    if (preferences) {
      setLocalPreferences({
        email_notifications: preferences.email_notifications,
        new_enrollment_alerts: preferences.new_enrollment_alerts,
        payment_notifications: preferences.payment_notifications,
        course_completion_alerts: preferences.course_completion_alerts,
        weekly_reports: preferences.weekly_reports,
        event_reminders: preferences.event_reminders,
        in_app_notifications: preferences.in_app_notifications,
      });
    }
  }, [preferences]);

  const handleToggle = (key: keyof NotificationPreferences) => {
    setLocalPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    setHasChanges(true);
  };

  const handleSave = () => {
    updatePreferences.mutate(localPreferences, {
      onSuccess: () => {
        setHasChanges(false);
      },
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="w-8 h-8 animate-spin text-[#00843D]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-[#333333]">
        Notification Preferences
      </h2>

      <div className="space-y-3">
        {notificationItems.map((item) => (
          <div
            key={item.key}
            className="flex items-center justify-between p-4 bg-white border border-gray-200 shadow-sm rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div>
              <p className="text-[#333333] font-semibold">{item.label}</p>
              <p className="text-sm text-[#666666]">{item.description}</p>
            </div>
            <Switch
              checked={localPreferences[item.key]}
              onCheckedChange={() => handleToggle(item.key)}
              className="data-[state=checked]:bg-[#00843D]"
            />
          </div>
        ))}
      </div>

      <div className="flex justify-end pt-4">
        <Button
          onClick={handleSave}
          disabled={!hasChanges || updatePreferences.isPending}
          className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg flex items-center"
        >
          {updatePreferences.isPending ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Save Preferences
            </>
          )}
        </Button>
      </div>
    </div>
  );
}