interface User {
  id: string | number;
  name: string;
}

interface UsersListProps {
  users: User[]
}

interface UserCardProps {
  name: string;
}

export { User, UsersListProps, UserCardProps };