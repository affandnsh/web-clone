import { permanentRedirect } from 'next/navigation';

export default function LegacyStudioRedirectPage() {
  permanentRedirect('/axs-studio');
}
