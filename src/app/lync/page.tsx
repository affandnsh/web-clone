import { permanentRedirect } from 'next/navigation';

export default function LegacyLyncRedirectPage() {
  permanentRedirect('/axs-lync');
}
