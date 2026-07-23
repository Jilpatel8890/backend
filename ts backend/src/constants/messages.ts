export const MESSAGES = {
  COMMON: {
    INTERNAL_SERVER_ERROR: "Internal Server Error",
    FORBIDDEN: "Forbidden",
    ACCESS_DENIED: "Access denied",
    AUTHENTICATION_REQUIRED: "Authentication required",
  },

  AUTH: {
    EMAIL_ALREADY_EXISTS: "Email already exists",
    USER_ROLE_NOT_FOUND: "User role not found",
    INVALID_CREDENTIALS: "Invalid credentials",
    USER_NOT_FOUND: "User not found",
    OTP_NOT_FOUND: "OTP not found",
    INVALID_OTP: "Invalid OTP",
    OTP_EXPIRED: "OTP expired",
    OTP_SENT: "OTP sent successfully.",
    OTP_RESENT: "OTP resent successfully.",
    OTP_VERIFIED: "OTP verified successfully.",
    USER_REGISTERED: "User registered successfully",
    PASSWORD_RESET_REQUIRED_FIELDS: "Email, OTP, and new password are required",
    PASSWORD_RESET_SUCCESS: "Password reset successfully",
    REFRESH_TOKEN_REQUIRED: "Refresh token required",
    INVALID_REFRESH_TOKEN: "Invalid refresh token",
    ACCESS_TOKEN_REQUIRED: "Access token required",
    INVALID_ACCESS_TOKEN: "Invalid access token",
    INVALID_TOKEN_FORMAT: "Invalid token format",
    TOKEN_EXPIRED: "Token expired",
    INVALID_TOKEN: "Invalid token",
    LOGGED_OUT: "Logged out successfully",
    
  },

  USER: {
    ADMIN_ROLE_NOT_FOUND: "Admin role not found",
    INVALID_ROLE: "Invalid Role",
    SUPER_ADMIN_CANNOT_BE_CREATED: "Super Admin cannot be created",
    ADMIN_CAN_CREATE_ONLY_USER: "Admin can create only User",
    USER_NOT_FOUND: "User not found",
    USER_DOES_NOT_EXIST: "User does not exist",
    ADMIN_CAN_ONLY_UPDATE_USERS: "Admin can only update Users",
    ADMIN_CAN_ONLY_DELETE_USERS: "Admin can only delete Users",
    FETCHED: "Users fetched successfully",
    DELETED: "User deleted successfully",
    SUPER_ADMIN_CANNOT_BE_EDITED: "Super Admin cannot be edited.",
    SUPER_ADMIN_CANNOT_BE_DELETED: "Super Admin cannot be deleted.",
  },

  ROLE: {
    ALREADY_EXISTS: "Role already exists",
    NOT_FOUND: "Role not found",
    FETCHED: "Roles fetched successfully",
    DELETED: "Role deleted successfully",
  },

  MODULE: {
    ALREADY_EXISTS: "Module already exists",
    NOT_FOUND: "Module not found",
    FETCHED: "Modules fetched successfully",
    DELETED: "Module deleted successfully",
  },

  PERMISSION: {
    ROLE_NOT_FOUND: "Role not found",
    MODULE_NOT_FOUND: "Module not found",
    NOT_FOUND: "Permission not found",
    ALREADY_EXISTS: "Permission mapping already exists for this role and module",
    FETCHED: "Permissions fetched successfully",
    DELETED: "Permission deleted successfully",
  },

  AUTHORIZATION: {
    ROLE_NOT_FOUND: "Access denied: Role not found",
    MODULE_NOT_FOUND: "Access denied: Module not found",
  },

  SHORT_URL: {
    ALREADY_EXISTS: "Short URL already exists for this URL",
    CREATED: "Short URL created successfully",
    INVALID_SHORT_CODE: "Invalid short code",
    NOT_FOUND: "Short URL not found",
  },

  VALIDATION: {
    INVALID_EMAIL: "Invalid email address",
    INVALID_PHONE: "Invalid phone number",
    NAME_MIN: "Name must contain at least 3 characters",
    NAME_MAX: "Name cannot exceed 50 characters",
    PASSWORD_REQUIRED: "Password is required",
    PASSWORD_MIN: "Password must be at least 8 characters",
    PASSWORD_MIN_USER: "Password should be minimum 8 characters",
    PASSWORD_MAX: "Password cannot exceed 20 characters",
    PASSWORD_COMPLEXITY: "Password must contain uppercase, lowercase, number and special character",
    WEAK_PASSWORD: "Weak password",
    OTP_LENGTH: "OTP must be 6 digits",
    OTP_NUMERIC: "OTP must contain only numbers",
    REFRESH_TOKEN_REQUIRED: "Refresh token is required",
    INVALID_USER_ID: "Invalid user id",
    ROLE_NAME_REQUIRED: "Role name is required",
    MODULE_NAME_REQUIRED: "Module name is required",
    ROLE_ID_POSITIVE: "roleId must be a positive integer",
    MODULE_ID_POSITIVE: "moduleId must be a positive integer",
  },

  ENCRYPTION: {
    INVALID_PAYLOAD_FORMAT: "Invalid encrypted payload format",
    INVALID_INITIALIZATION_VECTOR: "Invalid initialization vector",
    INVALID_AUTHENTICATION_TAG: "Invalid authentication tag",
  },

  SEEDER: {
    REQUIRED_MODULES_NOT_FOUND: "Required modules not found. Run ModuleSeeder first.",
    REQUIRED_ROLES_NOT_FOUND: "Required roles not found. Run RoleSeeder first.",
  },

  UPLOAD: {
    LIMIT_FILE_SIZE: "File too large",
    INVALID_IMAGE: "Only JPG/JPEG/PNG profile images are allowed",
    INVALID_FILE: "Invalid file",
  },

  AUDIT_ACTIONS:  {

    CREATE_USER: "CREATE_USER",
    GET_USERS: "GET_USERS",
    GET_USER: "GET_USER",
    UPDATE_USER: "UPDATE_USER",
    DELETE_USER: "DELETE_USER",

    CREATE_ROLE: "CREATE_ROLE",
    GET_ROLES: "GET_ROLES",
    GET_ROLE: "GET_ROLE",
    UPDATE_ROLE: "UPDATE_ROLE",
    DELETE_ROLE: "DELETE_ROLE",

    CREATE_MODULE: "CREATE_MODULE",
    GET_MODULES: "GET_MODULES",
    GET_MODULE: "GET_MODULE",
    UPDATE_MODULE: "UPDATE_MODULE",
    DELETE_MODULE: "DELETE_MODULE",

    CREATE_PERMISSION: "CREATE_PERMISSION",
    GET_PERMISSIONS: "GET_PERMISSIONS",
    GET_PERMISSION: "GET_PERMISSION",
    UPDATE_PERMISSION: "UPDATE_PERMISSION",
    DELETE_PERMISSION: "DELETE_PERMISSION",

    GET_PROFILE: "GET_PROFILE",
    UPDATE_PROFILE: "UPDATE_PROFILE",

    LOGIN: "LOGIN",
    LOGOUT: "LOGOUT",
    VERIFY_OTP: "VERIFY_OTP",
    FORGOT_PASSWORD: "FORGOT_PASSWORD",
    RESET_PASSWORD: "RESET_PASSWORD",

    CREATE_SHORT_URL: "CREATE_SHORT_URL",
    DELETE_SHORT_URL: "DELETE_SHORT_URL",

    UNAUTHORIZED_REQUEST: "UNAUTHORIZED_REQUEST",
    ROLE_NOT_FOUND: "ROLE_NOT_FOUND",
    MODULE_NOT_FOUND: "MODULE_NOT_FOUND",
    PERMISSION_MAPPING_NOT_FOUND: "PERMISSION_MAPPING_NOT_FOUND",
    ACCESS_DENIED: "ACCESS_DENIED",

    VALIDATE_PERMISSION_FAILED: "VALIDATE_PERMISSION_FAILED",
    CREATE_USER_FAILED: "CREATE_USER_FAILED",
    GET_USER_FAILED: "GET_USER_FAILED",
    GET_PROFILE_FAILED: "GET_PROFILE_FAILED",
    UPDATE_USER_FAILED: "UPDATE_USER_FAILED",
    DELETE_USER_FAILED: "DELETE_USER_FAILED",

    CREATE_ROLE_FAILED: "CREATE_ROLE_FAILED",
    GET_ROLE_FAILED: "GET_ROLE_FAILED",
    UPDATE_ROLE_FAILED: "UPDATE_ROLE_FAILED",
    DELETE_ROLE_FAILED: "DELETE_ROLE_FAILED",

    CREATE_MODULE_FAILED: "CREATE_MODULE_FAILED",
    GET_MODULE_FAILED: "GET_MODULE_FAILED",
    UPDATE_MODULE_FAILED: "UPDATE_MODULE_FAILED",
    DELETE_MODULE_FAILED: "DELETE_MODULE_FAILED",

    CREATE_PERMISSION_FAILED: "CREATE_PERMISSION_FAILED",
    GET_PERMISSION_FAILED: "GET_PERMISSION_FAILED",
    UPDATE_PERMISSION_FAILED: "UPDATE_PERMISSION_FAILED",
    DELETE_PERMISSION_FAILED: "DELETE_PERMISSION_FAILED",
  },

  PROFILE: {
    FETCHED: "Profile fetched successfully",
    UPDATED: "Profile updated successfully",
  },

  AUDIT_LOG: {
    FETCHED: "Audit logs fetched successfully",
  },
} as const;
