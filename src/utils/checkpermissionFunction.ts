export const checkpermissionFunction = (permissionObj?: any, modifier?: string, role: string = "") => {
  const isHidden = role !== "ADMIN" && !permissionObj[modifier];
  const isLock = role == "ADMIN" && !permissionObj[modifier];

  if (isHidden) {
    return "hide";
  } else if (isLock) {
    return "lock";
  } else {
    return "show";
  }
};
