import { jsx as _jsx } from "react/jsx-runtime";
import ReactDOM from 'react-dom/client';
import users from './data/data.json';
import { UsersList } from '@/components';
const reactRoot = ReactDOM.createRoot(document.getElementById('root'));
reactRoot.render(_jsx(UsersList, { users: users }));
