// Helper function to translate fields in an array of objects based on the current language
// This function abstracts the translation logic for different data types

function translateFields(data, language, fields) {
  return data.map((item) => {
    const translated = { ...item };
    fields.forEach((field) => {
      if (item[field] && typeof item[field] === 'object') {
        translated[field] = item[field][language];
      }
    });
    return translated;
  });
}

export const translateContacts = (data, language) => translateFields(data, language, ['title', 'linkText']);

export const translateProjects = (data, language) => translateFields(data, language, ['title', 'made', 'description', 'role']);

export const translateEducation = (data, language) => translateFields(data, language, ['title', 'date', 'description']);

export const translateExperience = (data, language) => translateFields(data, language, ['title', 'date', 'modality', 'description', 'skills']);

export const translateSkills = (data, language) => translateFields(data, language, ['description']);

export const translateCourses = (data, language) => translateFields(data, language, ['title', 'date']);

export const translateWork = (data, language) => translateFields(data, language, ['title', 'text', 'link']);

export const translateResources = (data, language) => {
  return data.map((item) => {
    const translated = { ...item };
    translated.title = item.title[language];
    translated.description = item.description[language];
    translated.links = item.links.map((link) => ({
      ...link,
      description: link.description[language],
    }));
    return translated;
  });
};
