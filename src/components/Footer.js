export const email = 'simonjoshoua23@gmail.com';

export function Profiles() {
  return <div className="links">
    <a href="https://github.com/Joshoua1">GitHub ↗</a>
    <a href="https://www.linkedin.com/in/joshoua-simon-319718251/">LinkedIn ↗</a>
  </div>;
}

export default function Footer() {
  return <footer className="wrap row"><a href={'mailto:' + email}>{email}</a><Profiles/></footer>;
}
