import he from 'he';

export default (notifications = []) =>
  notifications.map(notification => ({
    ...notification,
    html: he.decode(notification.html)
  }));
