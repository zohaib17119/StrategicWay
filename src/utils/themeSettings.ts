type ThemeSettings = {
  onboarding?: {
    departmentKey?: string;
  };
};

const DEFAULT_DEPARTMENT_SINGULAR = "Department";

const slugify = (value: string): string =>
  value
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const pluralize = (value: string): string => {
  const trimmed = value.trim();
  if (!trimmed) return DEFAULT_DEPARTMENT_SINGULAR;

  const lower = trimmed.toLowerCase();

  if (trimmed.length === 1) return `${trimmed}s`;

  if (/[sxz]$/.test(lower) || /(sh|ch)$/.test(lower)) {
    return `${trimmed}es`;
  }

  if (/[aeiou]y$/i.test(trimmed)) {
    return `${trimmed}s`;
  }

  if (/y$/i.test(trimmed)) {
    return `${trimmed.slice(0, -1)}ies`;
  }

  if (/[s]$/i.test(trimmed)) {
    return trimmed;
  }

  return `${trimmed}s`;
};

export const getDepartmentSingularLabel = (themeSettings?: ThemeSettings): string => {
  const fromTheme = themeSettings?.onboarding?.departmentKey?.trim();
  return fromTheme && fromTheme.length > 0 ? fromTheme : DEFAULT_DEPARTMENT_SINGULAR;
};

export const getDepartmentPluralLabel = (themeSettings?: ThemeSettings): string => {
  return pluralize(getDepartmentSingularLabel(themeSettings));
};

export const getDepartmentCategoryValue = (departmentKey?: string): string => {
  const singular = departmentKey?.trim() || DEFAULT_DEPARTMENT_SINGULAR;
  return slugify(singular);
};

export const getDepartmentPathSegment = (departmentKey?: string): string => {
  const singular = departmentKey?.trim() || DEFAULT_DEPARTMENT_SINGULAR;
  const plural = pluralize(singular);
  const slug = slugify(plural);
  return slug || slugify(DEFAULT_DEPARTMENT_SINGULAR);
};

export const getJobsAndDepartmentsPath = (departmentKey?: string): string =>
  `/setting/jobs?category=${getDepartmentCategoryValue(departmentKey)}`;
