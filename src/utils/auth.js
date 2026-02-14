export function hasRole(userRoles = [], required = []){
  if(!required.length) return true
  return required.some(r => userRoles.includes(r))
}
