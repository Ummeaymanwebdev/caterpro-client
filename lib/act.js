import toast from 'react-hot-toast';
import { api } from './api';

// protected mutation with toast feedback
export async function act(path, options, success, after) {
  try {
    await api(path, { ...options, auth: true });
    toast.success(success);
    after?.();
    return true;
  } catch (err) {
    toast.error(err.message);
    return false;
  }
}
