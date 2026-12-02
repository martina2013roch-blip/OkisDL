import { ModulePreviewPage } from '../components/ModulePreviewPage';
import { useLang } from '../i18n/LangProvider';

export function ProfilePage() {
  const { m } = useLang();

  return (
    <ModulePreviewPage
      icon="profile"
      title={m.modules.profile.title}
      badge={m.modules.badge}
      body={m.modules.profile.body}
      tour="profile-preview"
    />
  );
}
