import { ModulePreviewPage } from '../components/ModulePreviewPage';
import { useLang } from '../i18n/LangProvider';

export function FriendsPage() {
  const { m } = useLang();

  return (
    <ModulePreviewPage
      icon="friends"
      title={m.modules.friends.title}
      badge={m.modules.badge}
      body={m.modules.friends.body}
      tour="friends-preview"
    />
  );
}
