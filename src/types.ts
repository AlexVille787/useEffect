export interface UserListItem {
  id: string;
  name: string;
}

export interface UserDetailsData {
  id: string;
  name: string;
  avatar: string;
  details: {
    city: string;
    company: string;
    position: string;
  };
}

export interface SelectedUserInfo {
  id: string;
  name: string;
}
