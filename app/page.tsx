import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';

export default async function Home() {
  const session = await auth();

  if (!session) {
    redirect('/login');
  }

  const role = session.user.role;
  
  if (role === 'STUDENT') {
    redirect('/student/dashboard');
  } else if (role === 'PLACEMENT_OFFICER') {
    redirect('/officer/dashboard');
  } else if (role === 'ADMIN') {
    redirect('/admin/dashboard');
  } else {
    redirect('/login');
  }
}
