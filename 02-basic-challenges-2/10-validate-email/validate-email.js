function validateEmail(email) {
  if (email.indexOf("@") === -1) {
    return false;
  }

  const [localPart, domain] = email.split("@");

  if (localPart.length === 0 || domain.length < 3) {
    return false;
  }

  const domainExtention = domain.split(".");

  if (domainExtention.length < 2 || domainExtention[1] < 2) {
    return false;
  }

  return true;
}

module.exports = validateEmail;
