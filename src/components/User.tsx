import React from "react";
import { UsersListProps, UserCardProps, User } from "@/types";

export const UsersList: React.FC<UsersListProps> = ({ users }) => {
  return (
    <ul className="users-list">
      {users.map(user => (
        <li key={user.id} className="user-list__item">
          <UserCard name={user.name} />
        </li>
      ))}
    </ul>
  );
}

const UserCard: React.FC<UserCardProps> = ({ name }) => {
  return (
    <div className="user-card">
      <span className="user-card__title">{name}</span>
    </div>
  );
}