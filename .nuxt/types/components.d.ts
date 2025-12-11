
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

interface _GlobalComponents {
      'AboutsBanner': typeof import("../../app/components/abouts/banner.vue")['default']
    'AboutsPatner': typeof import("../../app/components/abouts/patner.vue")['default']
    'AboutsSection1': typeof import("../../app/components/abouts/section1.vue")['default']
    'AboutsSection2': typeof import("../../app/components/abouts/section2.vue")['default']
    'ContactsBanner': typeof import("../../app/components/contacts/banner.vue")['default']
    'ContactsForm': typeof import("../../app/components/contacts/form.vue")['default']
    'ContactsMap': typeof import("../../app/components/contacts/map.vue")['default']
    'ContactsTestimonial': typeof import("../../app/components/contacts/testimonial.vue")['default']
    'DashboardSidebar': typeof import("../../app/components/dashboard/sidebar.vue")['default']
    'DashboardTopbar': typeof import("../../app/components/dashboard/topbar.vue")['default']
    'Footer': typeof import("../../app/components/footer.vue")['default']
    'HomeHero': typeof import("../../app/components/home/Hero.vue")['default']
    'HomeFaq': typeof import("../../app/components/home/faq.vue")['default']
    'HomeFeatures': typeof import("../../app/components/home/features.vue")['default']
    'HomeFlow': typeof import("../../app/components/home/flow.vue")['default']
    'HomeIntro': typeof import("../../app/components/home/intro.vue")['default']
    'HomeLocation': typeof import("../../app/components/home/location.vue")['default']
    'HomeMarquee': typeof import("../../app/components/home/marquee.vue")['default']
    'HomeRegister': typeof import("../../app/components/home/register.vue")['default']
    'HomeWhyUs': typeof import("../../app/components/home/why_us.vue")['default']
    'HomeWhyUsTwo': typeof import("../../app/components/home/why_us_two.vue")['default']
    'Nav': typeof import("../../app/components/nav.vue")['default']
    'PlansChecker': typeof import("../../app/components/plans/checker.vue")['default']
    'ServicesBanner': typeof import("../../app/components/services/banner.vue")['default']
    'ServicesContent': typeof import("../../app/components/services/content.vue")['default']
    'ServicesImageCard': typeof import("../../app/components/services/image-card.vue")['default']
    'ServicesMarque': typeof import("../../app/components/services/marque.vue")['default']
    'ServicesSubContent': typeof import("../../app/components/services/sub/sub-content.vue")['default']
    'ServicesSubMarquee': typeof import("../../app/components/services/sub/sub-marquee.vue")['default']
    'ServicesSubService1': typeof import("../../app/components/services/sub/sub-service1.vue")['default']
    'AuthState': typeof import("../../node_modules/.pnpm/nuxt-auth-utils@0.5.24_bcrypt@6.0.0_magicast@0.3.5/node_modules/nuxt-auth-utils/dist/runtime/app/components/AuthState.vue")['default']
    'NuxtWelcome': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/welcome.vue")['default']
    'NuxtLayout': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-layout")['default']
    'NuxtErrorBoundary': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
    'ClientOnly': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/client-only")['default']
    'DevOnly': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/dev-only")['default']
    'ServerPlaceholder': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/server-placeholder")['default']
    'NuxtLink': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-link")['default']
    'NuxtLoadingIndicator': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
    'NuxtTime': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
    'NuxtRouteAnnouncer': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
    'NuxtImg': typeof import("../../node_modules/.pnpm/@nuxt+image@1.11.0_@netlify_6bb39f17ad065521c08244832bd86526/node_modules/@nuxt/image/dist/runtime/components/NuxtImg.vue")['default']
    'NuxtPicture': typeof import("../../node_modules/.pnpm/@nuxt+image@1.11.0_@netlify_6bb39f17ad065521c08244832bd86526/node_modules/@nuxt/image/dist/runtime/components/NuxtPicture.vue")['default']
    'NuxtPage': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/pages/runtime/page")['default']
    'NoScript': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['NoScript']
    'Link': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Link']
    'Base': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Base']
    'Title': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Title']
    'Meta': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Meta']
    'Style': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Style']
    'Head': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Head']
    'Html': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Html']
    'Body': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Body']
    'NuxtIsland': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-island")['default']
    'NuxtRouteAnnouncer': typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/server-placeholder")['default']
      'LazyAboutsBanner': LazyComponent<typeof import("../../app/components/abouts/banner.vue")['default']>
    'LazyAboutsPatner': LazyComponent<typeof import("../../app/components/abouts/patner.vue")['default']>
    'LazyAboutsSection1': LazyComponent<typeof import("../../app/components/abouts/section1.vue")['default']>
    'LazyAboutsSection2': LazyComponent<typeof import("../../app/components/abouts/section2.vue")['default']>
    'LazyContactsBanner': LazyComponent<typeof import("../../app/components/contacts/banner.vue")['default']>
    'LazyContactsForm': LazyComponent<typeof import("../../app/components/contacts/form.vue")['default']>
    'LazyContactsMap': LazyComponent<typeof import("../../app/components/contacts/map.vue")['default']>
    'LazyContactsTestimonial': LazyComponent<typeof import("../../app/components/contacts/testimonial.vue")['default']>
    'LazyDashboardSidebar': LazyComponent<typeof import("../../app/components/dashboard/sidebar.vue")['default']>
    'LazyDashboardTopbar': LazyComponent<typeof import("../../app/components/dashboard/topbar.vue")['default']>
    'LazyFooter': LazyComponent<typeof import("../../app/components/footer.vue")['default']>
    'LazyHomeHero': LazyComponent<typeof import("../../app/components/home/Hero.vue")['default']>
    'LazyHomeFaq': LazyComponent<typeof import("../../app/components/home/faq.vue")['default']>
    'LazyHomeFeatures': LazyComponent<typeof import("../../app/components/home/features.vue")['default']>
    'LazyHomeFlow': LazyComponent<typeof import("../../app/components/home/flow.vue")['default']>
    'LazyHomeIntro': LazyComponent<typeof import("../../app/components/home/intro.vue")['default']>
    'LazyHomeLocation': LazyComponent<typeof import("../../app/components/home/location.vue")['default']>
    'LazyHomeMarquee': LazyComponent<typeof import("../../app/components/home/marquee.vue")['default']>
    'LazyHomeRegister': LazyComponent<typeof import("../../app/components/home/register.vue")['default']>
    'LazyHomeWhyUs': LazyComponent<typeof import("../../app/components/home/why_us.vue")['default']>
    'LazyHomeWhyUsTwo': LazyComponent<typeof import("../../app/components/home/why_us_two.vue")['default']>
    'LazyNav': LazyComponent<typeof import("../../app/components/nav.vue")['default']>
    'LazyPlansChecker': LazyComponent<typeof import("../../app/components/plans/checker.vue")['default']>
    'LazyServicesBanner': LazyComponent<typeof import("../../app/components/services/banner.vue")['default']>
    'LazyServicesContent': LazyComponent<typeof import("../../app/components/services/content.vue")['default']>
    'LazyServicesImageCard': LazyComponent<typeof import("../../app/components/services/image-card.vue")['default']>
    'LazyServicesMarque': LazyComponent<typeof import("../../app/components/services/marque.vue")['default']>
    'LazyServicesSubContent': LazyComponent<typeof import("../../app/components/services/sub/sub-content.vue")['default']>
    'LazyServicesSubMarquee': LazyComponent<typeof import("../../app/components/services/sub/sub-marquee.vue")['default']>
    'LazyServicesSubService1': LazyComponent<typeof import("../../app/components/services/sub/sub-service1.vue")['default']>
    'LazyAuthState': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt-auth-utils@0.5.24_bcrypt@6.0.0_magicast@0.3.5/node_modules/nuxt-auth-utils/dist/runtime/app/components/AuthState.vue")['default']>
    'LazyNuxtWelcome': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/welcome.vue")['default']>
    'LazyNuxtLayout': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
    'LazyNuxtErrorBoundary': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
    'LazyClientOnly': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/client-only")['default']>
    'LazyDevOnly': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/dev-only")['default']>
    'LazyServerPlaceholder': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/server-placeholder")['default']>
    'LazyNuxtLink': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-link")['default']>
    'LazyNuxtLoadingIndicator': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
    'LazyNuxtTime': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
    'LazyNuxtRouteAnnouncer': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
    'LazyNuxtImg': LazyComponent<typeof import("../../node_modules/.pnpm/@nuxt+image@1.11.0_@netlify_6bb39f17ad065521c08244832bd86526/node_modules/@nuxt/image/dist/runtime/components/NuxtImg.vue")['default']>
    'LazyNuxtPicture': LazyComponent<typeof import("../../node_modules/.pnpm/@nuxt+image@1.11.0_@netlify_6bb39f17ad065521c08244832bd86526/node_modules/@nuxt/image/dist/runtime/components/NuxtPicture.vue")['default']>
    'LazyNuxtPage': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/pages/runtime/page")['default']>
    'LazyNoScript': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['NoScript']>
    'LazyLink': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Link']>
    'LazyBase': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Base']>
    'LazyTitle': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Title']>
    'LazyMeta': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Meta']>
    'LazyStyle': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Style']>
    'LazyHead': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Head']>
    'LazyHtml': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Html']>
    'LazyBody': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/head/runtime/components")['Body']>
    'LazyNuxtIsland': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/nuxt-island")['default']>
    'LazyNuxtRouteAnnouncer': LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.1.2_@netlify+blobs@9_5580e508daf8292ea2269e6128b4c1e6/node_modules/nuxt/dist/app/components/server-placeholder")['default']>
}

declare module 'vue' {
  export interface GlobalComponents extends _GlobalComponents { }
}

export {}
