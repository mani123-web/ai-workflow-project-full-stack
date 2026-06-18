export const isAdminEmail = (email: string): boolean => {
  return email.endsWith('@cloudanalogy.com');
};

export const getUserRole = (email: string): 'admin' | 'user' => {
  return isAdminEmail(email) ? 'admin' : 'user';
};