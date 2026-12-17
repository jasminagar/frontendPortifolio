import './UserCard.css';

function UserCard({ user, onDelete, deleting, onUpdateRoles, updatingRole }) {
  const roleNames = (user.rolesAsStrings ?? user.roles ?? [])
    .map(role => role.role ?? role);
  const hasAdminRole = roleNames.includes('ADMIN');
  const nextRoles = hasAdminRole
    ? roleNames.filter(role => role !== 'ADMIN')
    : [...roleNames, 'ADMIN'];

  return (
    <article className="user-card">
      <button
        type="button"
        disabled={deleting || updatingRole}
        onClick={() => onDelete(user.username)}
      >
        {deleting ? 'Sletter bruger...' : 'Slet bruger'}
      </button>
      <h3>{user.username}</h3>
      <p><strong>Bruger-ID:</strong> {user.id}</p>
      <p>
        <strong>Roller:</strong>{' '}
        {roleNames.length > 0 ? roleNames.join(', ') : 'Ingen roller tildelt'}
      </p>
      <button
        type="button"
        disabled={deleting || updatingRole}
        onClick={() => onUpdateRoles(user.username, nextRoles)}
      >
        {updatingRole
          ? 'Opdaterer rolle...'
          : hasAdminRole
            ? 'Fjern adminrolle'
            : 'Gør til admin'}
      </button>
    </article>
  );
}

export default UserCard;
