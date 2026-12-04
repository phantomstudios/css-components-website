import { createServerFn } from "@tanstack/react-start";

export const getPackageVersion = async (
  packageName: string,
): Promise<string | null> => {
  const apiUrl = `https://registry.npmjs.org/${packageName}`;

  try {
    const response = await fetch(apiUrl);
    if (!response.ok) return null;
    const data = await response.json();
    const version: string | null = data["dist-tags"]?.["latest"] ?? null;
    return version;
  } catch (error) {
    console.error(`Error fetching version of ${packageName}:`, error);
    return null;
  }
};

export const getPackageVersionFn = createServerFn({ method: "GET" })
  .validator((packageName: string) => packageName)
  .handler(async ({ data: packageName }) => {
    return getPackageVersion(packageName);
  });
