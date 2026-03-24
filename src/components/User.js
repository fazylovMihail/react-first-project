import { jsx as _jsx } from "react/jsx-runtime";
export const UsersList = ({ users }) => {
    return (_jsx("ul", { className: "users-list", children: users.map(user => (_jsx("li", { className: "user-list__item", children: _jsx(UserCard, { name: user.name }) }, user.id))) }));
};
const UserCard = ({ name }) => {
    return (_jsx("div", { className: "user-card", children: _jsx("span", { className: "user-card__title", children: name }) }));
};
