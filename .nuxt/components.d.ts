
import type { DefineComponent, SlotsType } from 'vue'
type IslandComponent<T extends DefineComponent> = T & DefineComponent<{}, {refresh: () => Promise<void>}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, SlotsType<{ fallback: { error: unknown } }>>

type HydrationStrategies = {
  hydrateOnVisible?: IntersectionObserverInit | true
  hydrateOnIdle?: number | true
  hydrateOnInteraction?: keyof HTMLElementEventMap | Array<keyof HTMLElementEventMap> | true
  hydrateOnMediaQuery?: string
  hydrateAfter?: number
  hydrateWhen?: boolean
  hydrateNever?: true
}
type LazyComponent<T> = (T & DefineComponent<HydrationStrategies, {}, {}, {}, {}, {}, {}, { hydrated: () => void }>)


export const AboutsBanner: typeof import("../app/components/abouts/banner.vue")['default']
export const AboutsPatner: typeof import("../app/components/abouts/patner.vue")['default']
export const AboutsSection1: typeof import("../app/components/abouts/section1.vue")['default']
export const AboutsSection2: typeof import("../app/components/abouts/section2.vue")['default']
export const ContactsBanner: typeof import("../app/components/contacts/banner.vue")['default']
export const ContactsForm: typeof import("../app/components/contacts/form.vue")['default']
export const ContactsMap: typeof import("../app/components/contacts/map.vue")['default']
export const ContactsTestimonial: typeof import("../app/components/contacts/testimonial.vue")['default']
export const DashboardSidebar: typeof import("../app/components/dashboard/sidebar.vue")['default']
export const DashboardTopbar: typeof import("../app/components/dashboard/topbar.vue")['default']
export const Footer: typeof import("../app/components/footer.vue")['default']
export const HomeHero: typeof import("../app/components/home/Hero.vue")['default']
export const HomeFaq: typeof import("../app/components/home/faq.vue")['default']
export const HomeFeatures: typeof import("../app/components/home/features.vue")['default']
export const HomeFlow: typeof import("../app/components/home/flow.vue")['default']
export const HomeIntro: typeof import("../app/components/home/intro.vue")['default']
export const HomeLocation: typeof import("../app/components/home/location.vue")['default']
export const HomeMarquee: typeof import("../app/components/home/marquee.vue")['default']
export const HomeRegister: typeof import("../app/components/home/register.vue")['default']
export const HomeWhyUs: typeof import("../app/components/home/why_us.vue")['default']
export const HomeWhyUsTwo: typeof import("../app/components/home/why_us_two.vue")['default']
export const Nav: typeof import("../app/components/nav.vue")['default']
export const PlansChecker: typeof import("../app/components/plans/checker.vue")['default']
export const ServicesBanner: typeof import("../app/components/services/banner.vue")['default']
export const ServicesContent: typeof import("../app/components/services/content.vue")['default']
export const ServicesImageCard: typeof import("../app/components/services/image-card.vue")['default']
export const ServicesMarque: typeof import("../app/components/services/marque.vue")['default']
export const ServicesSubContent: typeof import("../app/components/services/sub/sub-content.vue")['default']
export const ServicesSubMarquee: typeof import("../app/components/services/sub/sub-marquee.vue")['default']
export const ServicesSubService1: typeof import("../app/components/services/sub/sub-service1.vue")['default']
export const AuthState: typeof import("../node_modules/.pnpm/nuxt-auth-utils@0.5.24_bcrypt@6.0.0_magicast@0.3.5/node_modules/nuxt-auth-utils/dist/runtime/app/components/AuthState.vue")['default']
export const NuxtWelcome: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/welcome.vue")['default']
export const NuxtLayout: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-layout")['default']
export const NuxtErrorBoundary: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
export const ClientOnly: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/client-only")['default']
export const DevOnly: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/dev-only")['default']
export const ServerPlaceholder: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/server-placeholder")['default']
export const NuxtLink: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-link")['default']
export const NuxtLoadingIndicator: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
export const NuxtTime: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
export const NuxtRouteAnnouncer: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
export const NuxtImg: typeof import("../node_modules/.pnpm/@nuxt+image@1.11.0_@netlify_6bb39f17ad065521c08244832bd86526/node_modules/@nuxt/image/dist/runtime/components/NuxtImg.vue")['default']
export const NuxtPicture: typeof import("../node_modules/.pnpm/@nuxt+image@1.11.0_@netlify_6bb39f17ad065521c08244832bd86526/node_modules/@nuxt/image/dist/runtime/components/NuxtPicture.vue")['default']
export const NuxtPage: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/pages/runtime/page")['default']
export const NoScript: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['NoScript']
export const Link: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Link']
export const Base: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Base']
export const Title: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Title']
export const Meta: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Meta']
export const Style: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Style']
export const Head: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Head']
export const Html: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Html']
export const Body: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Body']
export const NuxtIsland: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-island")['default']
export const NuxtRouteAnnouncer: typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/server-placeholder")['default']
export const LazyAboutsBanner: LazyComponent<typeof import("../app/components/abouts/banner.vue")['default']>
export const LazyAboutsPatner: LazyComponent<typeof import("../app/components/abouts/patner.vue")['default']>
export const LazyAboutsSection1: LazyComponent<typeof import("../app/components/abouts/section1.vue")['default']>
export const LazyAboutsSection2: LazyComponent<typeof import("../app/components/abouts/section2.vue")['default']>
export const LazyContactsBanner: LazyComponent<typeof import("../app/components/contacts/banner.vue")['default']>
export const LazyContactsForm: LazyComponent<typeof import("../app/components/contacts/form.vue")['default']>
export const LazyContactsMap: LazyComponent<typeof import("../app/components/contacts/map.vue")['default']>
export const LazyContactsTestimonial: LazyComponent<typeof import("../app/components/contacts/testimonial.vue")['default']>
export const LazyDashboardSidebar: LazyComponent<typeof import("../app/components/dashboard/sidebar.vue")['default']>
export const LazyDashboardTopbar: LazyComponent<typeof import("../app/components/dashboard/topbar.vue")['default']>
export const LazyFooter: LazyComponent<typeof import("../app/components/footer.vue")['default']>
export const LazyHomeHero: LazyComponent<typeof import("../app/components/home/Hero.vue")['default']>
export const LazyHomeFaq: LazyComponent<typeof import("../app/components/home/faq.vue")['default']>
export const LazyHomeFeatures: LazyComponent<typeof import("../app/components/home/features.vue")['default']>
export const LazyHomeFlow: LazyComponent<typeof import("../app/components/home/flow.vue")['default']>
export const LazyHomeIntro: LazyComponent<typeof import("../app/components/home/intro.vue")['default']>
export const LazyHomeLocation: LazyComponent<typeof import("../app/components/home/location.vue")['default']>
export const LazyHomeMarquee: LazyComponent<typeof import("../app/components/home/marquee.vue")['default']>
export const LazyHomeRegister: LazyComponent<typeof import("../app/components/home/register.vue")['default']>
export const LazyHomeWhyUs: LazyComponent<typeof import("../app/components/home/why_us.vue")['default']>
export const LazyHomeWhyUsTwo: LazyComponent<typeof import("../app/components/home/why_us_two.vue")['default']>
export const LazyNav: LazyComponent<typeof import("../app/components/nav.vue")['default']>
export const LazyPlansChecker: LazyComponent<typeof import("../app/components/plans/checker.vue")['default']>
export const LazyServicesBanner: LazyComponent<typeof import("../app/components/services/banner.vue")['default']>
export const LazyServicesContent: LazyComponent<typeof import("../app/components/services/content.vue")['default']>
export const LazyServicesImageCard: LazyComponent<typeof import("../app/components/services/image-card.vue")['default']>
export const LazyServicesMarque: LazyComponent<typeof import("../app/components/services/marque.vue")['default']>
export const LazyServicesSubContent: LazyComponent<typeof import("../app/components/services/sub/sub-content.vue")['default']>
export const LazyServicesSubMarquee: LazyComponent<typeof import("../app/components/services/sub/sub-marquee.vue")['default']>
export const LazyServicesSubService1: LazyComponent<typeof import("../app/components/services/sub/sub-service1.vue")['default']>
export const LazyAuthState: LazyComponent<typeof import("../node_modules/.pnpm/nuxt-auth-utils@0.5.24_bcrypt@6.0.0_magicast@0.3.5/node_modules/nuxt-auth-utils/dist/runtime/app/components/AuthState.vue")['default']>
export const LazyNuxtWelcome: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/welcome.vue")['default']>
export const LazyNuxtLayout: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
export const LazyNuxtErrorBoundary: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
export const LazyClientOnly: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/client-only")['default']>
export const LazyDevOnly: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/dev-only")['default']>
export const LazyServerPlaceholder: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/server-placeholder")['default']>
export const LazyNuxtLink: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-link")['default']>
export const LazyNuxtLoadingIndicator: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
export const LazyNuxtTime: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
export const LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
export const LazyNuxtImg: LazyComponent<typeof import("../node_modules/.pnpm/@nuxt+image@1.11.0_@netlify_6bb39f17ad065521c08244832bd86526/node_modules/@nuxt/image/dist/runtime/components/NuxtImg.vue")['default']>
export const LazyNuxtPicture: LazyComponent<typeof import("../node_modules/.pnpm/@nuxt+image@1.11.0_@netlify_6bb39f17ad065521c08244832bd86526/node_modules/@nuxt/image/dist/runtime/components/NuxtPicture.vue")['default']>
export const LazyNuxtPage: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/pages/runtime/page")['default']>
export const LazyNoScript: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['NoScript']>
export const LazyLink: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Link']>
export const LazyBase: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Base']>
export const LazyTitle: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Title']>
export const LazyMeta: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Meta']>
export const LazyStyle: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Style']>
export const LazyHead: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Head']>
export const LazyHtml: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Html']>
export const LazyBody: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Body']>
export const LazyNuxtIsland: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-island")['default']>
export const LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/server-placeholder")['default']>

export const componentNames: string[]
