import { ModulePreviewPage } from '../components/ModulePreviewPage';
import { useLang } from '../i18n/LangProvider';

export function ActivityPage() {
  const { m } = useLang();

  return (
    <ModulePreviewPage
      icon="activity"
      title={m.modules.activity.title}
      badge={m.modules.badge}
      body={m.modules.activity.body}
      tour="activity-preview"
    />
  );
}
