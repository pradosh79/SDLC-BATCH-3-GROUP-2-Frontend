import PropTypes from "prop-types";

const AuthLayout = ({ children }) => {
  return (
    <div className="auth-page">
      {children}
    </div>
  );
};

AuthLayout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AuthLayout;
