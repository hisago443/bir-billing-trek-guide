import { lazy } from 'react'
import { createBrowserRouter, Navigate, useParams, type RouteObject } from 'react-router-dom'
import { Layout } from '@/components/shell/Layout'
import HomePage from '@/pages/home/HomePage'

const FlyPage = lazy(() => import('@/pages/fly/FlyPage'))
const FirstFlightPage = lazy(() => import('@/pages/fly/FirstFlightPage'))
const LearnPage = lazy(() => import('@/pages/fly/LearnPage'))
const SoloPage = lazy(() => import('@/pages/fly/SoloPage'))
const SafetyPage = lazy(() => import('@/pages/fly/SafetyPage'))
const PrayPage = lazy(() => import('@/pages/pray/PrayPage'))
const MonasteryPage = lazy(() => import('@/pages/pray/MonasteryPage'))
const EatPage = lazy(() => import('@/pages/eat/EatPage'))
const CafePage = lazy(() => import('@/pages/eat/CafePage'))
const WalkPage = lazy(() => import('@/pages/walk/WalkPage'))
const WalkDetailPage = lazy(() => import('@/pages/walk/WalkDetailPage'))
const StayPage = lazy(() => import('@/pages/stay/StayPage'))
const StayDetailPage = lazy(() => import('@/pages/stay/StayDetailPage'))
const WhenToGoPage = lazy(() => import('@/pages/guide/WhenToGoPage'))
const GettingHerePage = lazy(() => import('@/pages/guide/GettingHerePage'))
const BeforeYouGoPage = lazy(() => import('@/pages/guide/BeforeYouGoPage'))
const MapPage = lazy(() => import('@/pages/map/MapPage'))
const PlacesPage = lazy(() => import('@/pages/places/PlacesPage'))
const PlacePage = lazy(() => import('@/pages/places/PlacePage'))
const PlanPage = lazy(() => import('@/pages/plan/PlanPage'))
const TodayPage = lazy(() => import('@/pages/today/TodayPage'))
const JournalPage = lazy(() => import('@/pages/journal/JournalPage'))
const ArticlePage = lazy(() => import('@/pages/journal/ArticlePage'))
const FlagsPage = lazy(() => import('@/pages/flags/FlagsPage'))
const CreditsPage = lazy(() => import('@/pages/about/CreditsPage'))
const PrivacyPage = lazy(() => import('@/pages/about/PrivacyPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

const PAGES: readonly RouteObject[] = [
  { path: 'fly', element: <FlyPage /> },
  { path: 'fly/first-flight', element: <FirstFlightPage /> },
  { path: 'fly/learn', element: <LearnPage /> },
  { path: 'fly/solo', element: <SoloPage /> },
  { path: 'fly/safety', element: <SafetyPage /> },
  { path: 'pray', element: <PrayPage /> },
  { path: 'pray/:slug', element: <MonasteryPage /> },
  { path: 'eat', element: <EatPage /> },
  { path: 'eat/:slug', element: <CafePage /> },
  { path: 'walk', element: <WalkPage /> },
  { path: 'walk/:slug', element: <WalkDetailPage /> },
  { path: 'stay', element: <StayPage /> },
  { path: 'stay/:slug', element: <StayDetailPage /> },
  { path: 'when-to-go', element: <WhenToGoPage /> },
  { path: 'getting-here', element: <GettingHerePage /> },
  { path: 'know-before-you-go', element: <BeforeYouGoPage /> },
  { path: 'map', element: <MapPage /> },
  { path: 'places', element: <PlacesPage /> },
  { path: 'places/:slug', element: <PlacePage /> },
  { path: 'plan', element: <PlanPage /> },
  { path: 'today', element: <TodayPage /> },
  { path: 'journal', element: <JournalPage /> },
  { path: 'journal/:slug', element: <ArticlePage /> },
  { path: 'flags', element: <FlagsPage /> },
  { path: 'credits', element: <CreditsPage /> },
  { path: 'privacy', element: <PrivacyPage /> },
]

/** Addresses from the old site. Details that no longer exist fall back to the section they were in. */
const MOVED: readonly [from: string, to: string][] = [
  ['paragliding', '/fly'],
  ['culture', '/pray'],
  ['cafes', '/eat'],
  ['cafes/:slug', '/eat'],
  ['treks', '/walk'],
  ['treks/:slug', '/walk'],
  ['accommodations', '/stay'],
  ['accommodations/:slug', '/stay'],
  ['explore', '/places'],
  ['destinations/bir-billing', '/'],
  ['destinations/gunehr', '/places/gunehar'],
  ['destinations/gharnala', '/places'],
  ['destinations/baragaon', '/places'],
  ['destinations/:slug', '/places/:slug'],
  ['articles', '/journal'],
  ['articles/paragliding-guide-bir-billing', '/fly'],
  ['articles/rajgundha-valley-trek-guide', '/walk/billing-to-rajgundha'],
  ['articles/thamsar-pass-trek-guide', '/walk/thamsar-pass'],
  ['articles/tibetan-monasteries-bir', '/pray'],
  ['articles/best-cafes-bir-billing', '/eat'],
  ['articles/barot-valley-hidden-gem', '/places/barot-valley'],
  ['articles/meditation-wellness-retreats-bir', '/pray/deer-park'],
  ['articles/:slug', '/journal'],
  ['activities', '/today'],
  ['community', '/flags'],
]

function Moved({ to }: { to: string }) {
  const { slug = '' } = useParams()
  return <Navigate to={to.replace(':slug', slug)} replace />
}

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      ...PAGES,
      ...MOVED.map(([path, to]) => ({ path, element: <Moved to={to} /> })),
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
