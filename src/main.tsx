import ReactDOM from 'react-dom/client';
import users from './data/data.json';
import { UsersList } from '@/components';

const reactRoot = ReactDOM.createRoot(document.getElementById('root') as HTMLDivElement);
reactRoot.render(<UsersList users={users} />);