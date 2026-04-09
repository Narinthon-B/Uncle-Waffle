export default defineNuxtRouteMiddleware(async (to, from) => {
    const disabledPages: string[] = [/* "/about" */];

    const isDisabledPage = disabledPages.some((page) => {
        if (page.endsWith("/*")) {
            const basePath = page.replace("/*", "");
            return to.path.startsWith(basePath);
        }
        return to.path === page;
    });

    if (isDisabledPage) {
        return navigateTo("/");
    }
});