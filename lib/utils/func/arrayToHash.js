export default (elements = []) => {
  const hash = {};
  elements.forEach(element => {
    hash[element.id] = element;
  });
  return hash;
};
