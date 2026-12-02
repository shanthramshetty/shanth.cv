/*
 * Project content for the Work slides and case studies.
 * `hero` drives the full-bleed work slide; `mockup` is the fallback art.
 */
import { MockupOTO, MockupNawPay, MockupNexaHR, MockupCamAI, MockupEventurox } from './ProjectArt'
import eventuroxHome from '../assets/images/eventurox/home.webp'
import otoCover from '../assets/images/oto/cover.webp'
import otoThumb from '../assets/images/oto/thumb.webp'
import nawThumb from '../assets/images/nawpay/thumb.webp'
import nexaThumb from '../assets/images/nexahr/thumb.webp'
import eventuroxThumb from '../assets/images/eventurox/thumb.webp'
import otoArchitecture from '../assets/images/oto/architecture.webp'
import otoFindCall1 from '../assets/images/oto/find-call-1.webp'
import otoFindCall2 from '../assets/images/oto/find-call-2.webp'
import otoFindCall3 from '../assets/images/oto/find-call-3.webp'
import otoFamily from '../assets/images/oto/family.webp'
import otoDriverAvailability from '../assets/images/oto/driver-availability.webp'
import otoEdgeCases from '../assets/images/oto/edge-cases.webp'
import otoReviewGaps from '../assets/images/oto/review-gaps.webp'
import otoDsColour from '../assets/images/oto/ds-colour.webp'
import otoDsType from '../assets/images/oto/ds-type.webp'
import otoDsContrast from '../assets/images/oto/ds-contrast.webp'
import otoDsStates from '../assets/images/oto/ds-states.webp'
import otoStory01 from '../assets/images/oto/story/slide-01.webp'
import otoStory02 from '../assets/images/oto/story/slide-02.webp'
import otoStory03 from '../assets/images/oto/story/slide-03.webp'
import otoStory04 from '../assets/images/oto/story/slide-04.webp'
import otoStory05 from '../assets/images/oto/story/slide-05.webp'
import otoStory06 from '../assets/images/oto/story/slide-06.webp'
import otoStory07 from '../assets/images/oto/story/slide-07.webp'
import otoStory08 from '../assets/images/oto/story/slide-08.webp'
import otoStory09 from '../assets/images/oto/story/slide-09.webp'
import otoStory10 from '../assets/images/oto/story/slide-10.webp'
import otoStory11 from '../assets/images/oto/story/slide-11.webp'
import nawPlayMerchant from '../assets/images/nawpay/play-merchant.webp'
import nawPlayCustomer from '../assets/images/nawpay/play-customer.webp'
import nawWebTopup from '../assets/images/nawpay/web-topup.webp'
import nawWebReport from '../assets/images/nawpay/web-report.webp'
import nawSplash from '../assets/images/nawpay/splash.webp'
import nawRegister from '../assets/images/nawpay/register.webp'
import nawHome from '../assets/images/nawpay/home.webp'
import nawMenu from '../assets/images/nawpay/menu.webp'
import nawProfile from '../assets/images/nawpay/profile.webp'
import nawRecharges from '../assets/images/nawpay/recharges.webp'
import nawHistory from '../assets/images/nawpay/history.webp'
import nawHistoryEmpty from '../assets/images/nawpay/history-empty.webp'
import nawBanksEmpty from '../assets/images/nawpay/banks-empty.webp'
import nawBanks from '../assets/images/nawpay/banks.webp'
import nawBulk from '../assets/images/nawpay/bulk-transfer.webp'
import nawDsColors from '../assets/images/nawpay/ds-colors.webp'
import nawDsSemantic from '../assets/images/nawpay/ds-semantic.webp'
import nawDsType from '../assets/images/nawpay/ds-type.webp'
import nawDsButtons from '../assets/images/nawpay/ds-buttons.webp'
import nawDsFeedback from '../assets/images/nawpay/ds-feedback.webp'
import nawDsInputs from '../assets/images/nawpay/ds-inputs.webp'
import nexaDashboardLifecycle from '../assets/images/nexahr/dashboard-lifecycle.webp'
import nexaDashboardCalendar from '../assets/images/nexahr/dashboard-calendar.webp'
import nexaMarketing from '../assets/images/nexahr/marketing.webp'
import nexaSignup from '../assets/images/nexahr/signup.webp'
import nexaLogin from '../assets/images/nexahr/login.webp'
import nexaEmployees from '../assets/images/nexahr/employees.webp'
import nexaEmptyEmployees from '../assets/images/nexahr/empty-employees.webp'
import nexaNoResults from '../assets/images/nexahr/no-results.webp'
import nexaAttendance from '../assets/images/nexahr/attendance.webp'
import nexaTimeOff from '../assets/images/nexahr/time-off.webp'
import nexaWorkplan from '../assets/images/nexahr/workplan.webp'
import nexaReportSettings from '../assets/images/nexahr/report-settings.webp'
import nexaCompanyDetails from '../assets/images/nexahr/company-details.webp'
import nexaDsColour from '../assets/images/nexahr/ds-colour.webp'
import nexaDsType from '../assets/images/nexahr/ds-type.webp'
import nexaDsIllustrations from '../assets/images/nexahr/ds-illustrations.webp'
import nexaDsLogo from '../assets/images/nexahr/ds-logo.webp'
import nexaMHome from '../assets/images/nexahr/m-home.webp'
import nexaMTimeOff from '../assets/images/nexahr/m-time-off.webp'
import nexaMProfile from '../assets/images/nexahr/m-profile.webp'
import nexaMClockIn from '../assets/images/nexahr/m-clock-in.webp'
import nexaMWorkplanEmpty from '../assets/images/nexahr/m-workplan-empty.webp'
import camThumb from '../assets/images/camai/thumb.webp'
import camCover from '../assets/images/camai/cover.webp'
import camPlatforms from '../assets/images/camai/platforms.webp'
import camPresetSystem from '../assets/images/camai/presets.webp'
import camDsFoundations from '../assets/images/camai/ds1.webp'
import camDsComponents from '../assets/images/camai/ds2.webp'
import camIosWelcome from '../assets/images/camai/ios-welcome.webp'
import camIosPermissions from '../assets/images/camai/ios-permissions.webp'
import camIosStyle from '../assets/images/camai/ios-style.webp'
import camIosCamera from '../assets/images/camai/ios-camera.webp'
import camIosPose from '../assets/images/camai/ios-pose.webp'
import camIosLive from '../assets/images/camai/ios-live.webp'
import camIosReview from '../assets/images/camai/ios-review.webp'
import camIosPresets from '../assets/images/camai/ios-presets.webp'
import camIosLight from '../assets/images/camai/ios-light.webp'
import camIosColor from '../assets/images/camai/ios-color.webp'
import camIosMasks from '../assets/images/camai/ios-masks.webp'
import camIosRemove from '../assets/images/camai/ios-remove.webp'
import camIosLibrary from '../assets/images/camai/ios-library.webp'
import camIosPacks from '../assets/images/camai/ios-packs.webp'
import camIosExport from '../assets/images/camai/ios-export.webp'
import camAndCamera from '../assets/images/camai/android-camera.webp'
import camAndPose from '../assets/images/camai/android-pose.webp'
import camAndPresets from '../assets/images/camai/android-presets.webp'
import camAndMasks from '../assets/images/camai/android-masks.webp'
import camAndLibrary from '../assets/images/camai/android-library.webp'
import camAndExport from '../assets/images/camai/android-export.webp'

/* ─── Project Data ──────────────────────────────────────────────── */

export const PROJECTS = [
  {
    id: 7, number: '01',
    title: 'OTO',
    category: 'Mobile App · Mobility',
    client: 'Personal Project',
    year: '2026',
    role: 'UX Designer',
    tools: 'Figma · FigJam',
    mockup: MockupOTO,
    hero: { image: otoThumb, position: '50% 50%' },
    showcase: {
      statement: 'Helping a village find a ride in one phone call.',
      tags: ['MobileApp', 'Mobility', 'DesignSystem'],
      summary: 'I designed two companion apps that let passengers in rural Kerala find a nearby driver who is free right now, and call them directly. No dispatch, no commission.',
      insight: '69 screens, 28 edge cases, a Malayalam-first design system and a business viability study.',
      background: 'radial-gradient(110% 90% at 100% 100%, #22A45D 0%, transparent 55%), radial-gradient(100% 80% at 0% 0%, #F6D843 0%, transparent 50%), #15241b',
      highlights: [
        { icon: 'search', title: 'Research that framed it.', detail: 'Bus routes cut, villages ageing, drivers invisible: the problem is structural, not one bad morning.' },
        { icon: 'phone', title: 'One call, no dispatch.', detail: 'No matching engine. Passengers call a driver directly and agree the fare together.' },
        { icon: 'users', title: 'Call for someone else.', detail: 'Family working abroad can find a driver for a parent and share the details.' },
        { icon: 'type', title: 'Malayalam-first system.', detail: 'One yellow action per screen, 16px minimum text and 48px touch targets.' },
      ],
    },
    cover: { src: otoCover, alt: 'Three OTO passenger screens: nearby drivers with a Call now button, a verified driver profile, and a driver on the way' },
    overviewFields: [
      { label: 'Role', value: 'UX Designer' },
      { label: 'Platform', value: 'iOS & Android · Passenger and Driver apps' },
      { label: 'Scope', value: '69 screens · Design system · Viability study' },
      { label: 'Tools', value: 'Figma · FigJam' },
    ],
    tagline: 'A village taxi network for rural Kerala. Passengers find a local driver who is free right now and book the ride in one phone call.',
    sections: [
      {
        type: 'text',
        label: 'The Story',
        heading: 'Why can\'t a village find a ride?',
        body: [
          'It\'s 5:20 AM in a village near Changanassery, Kerala. Mary\'s 71-year-old mother has a 7:30 appointment at Kottayam Medical College, and the first bus near their lane comes after eight. Her brother used to drive them, but he now works in Dubai.',
          'Ride-hailing apps don\'t come out this far, so Mary works through every number she knows. The auto driver she usually calls doesn\'t answer, twice. An old taxi number is switched off.',
          'Meanwhile Rajesh, a local auto driver, is sitting at the junction 1.2 km away with an empty seat. He has had no calls in two hours, and no way to tell anyone he is free.',
          'I told the problem through Rajesh, a driver persona, so both sides of the market stayed in view from the first frame. OTO was designed under the working title Village Taxi Connect, which is the name you\'ll see in the screens below.',
        ],
      },
      {
        type: 'deck',
        label: 'Problem Story',
        heading: 'The whole problem, told by Rajesh',
        body: 'Before designing a single screen, I wrote the problem as an 11-slide story narrated by a driver persona: one hard morning, the research behind it, the problem statement, and how the product answers it. Swipe through, or tap a slide to enlarge it.',
        slides: [
          { src: otoStory01, alt: 'Meet Rajesh, an auto driver in Changanassery, who narrates the story.', caption: 'Meet the narrator' },
          { src: otoStory02, alt: '5:20 AM: Mary\'s 71-year-old mother has a 7:30 hospital appointment in Kottayam, and the first bus comes after eight.', caption: 'The need' },
          { src: otoStory03, alt: 'Mary tries every number she knows: a missed auto driver, a switched-off taxi, and a ride app with no cars nearby.', caption: 'The search' },
          { src: otoStory04, alt: 'Rajesh sits at the junction 1.2 km away with an empty seat and no calls in two hours.', caption: 'The other side' },
          { src: otoStory05, alt: 'Why it keeps happening: bus cuts, an ageing population and auto stands without listed numbers.', caption: 'Why it keeps happening' },
          { src: otoStory06, alt: 'The problem statement, with who, where and when, ending in a How Might We question.', caption: 'The problem statement' },
          { src: otoStory07, alt: 'The solution: Rajesh goes Online, Mary calls him, and Amma is on her way.', caption: 'The solution' },
          { src: otoStory08, alt: 'Every blocker from the morning mapped to a feature, from the Online toggle to the did-you-get-a-ride check.', caption: 'Every blocker, answered' },
          { src: otoStory09, alt: 'Comparison of Uber, Rapido, Ola, Kerala Savaari and Village Taxi Connect on village reach, booking and commission.', caption: 'City apps vs the village' },
          { src: otoStory10, alt: 'What only Village Taxi Connect does, and where the big apps are still stronger.', caption: 'What\'s special' },
          { src: otoStory11, alt: 'Next steps: field validation with drivers, families and elders, starting at one stand.', caption: 'What we\'ll prove next' },
        ],
      },
      {
        type: 'stats',
        label: 'Why It Keeps Happening',
        heading: 'It isn\'t one bad morning.',
        body: 'Fewer buses, older villages, families working abroad, apps that stop at the town limit, and drivers nobody can see. Desk research showed the problem is structural, and growing.',
        items: [
          { value: '35k → 7k', label: 'Private buses in Kerala, 2011 to 2024', source: 'CPPR' },
          { value: 'Half', label: 'Of daily bus riders lost, 2013 to 2023', source: 'Kerala MVD via CPPR' },
          { value: '17.5%', label: 'Of rural Keralites are 60 or older', source: 'IAR 2023' },
          { value: '14 / 370', label: 'Kerala auto stands that list any phone number', source: 'Rentech' },
        ],
      },
      {
        type: 'quote',
        label: 'Problem Statement',
        body: 'Passengers in rural Kerala, many of them older people or relatives booking for them, have no reliable way to find a local auto or taxi that is free right now. Meanwhile, nearby drivers sit idle with no way to show they are available.',
        quote: 'How might we connect a passenger to a nearby, available driver in one phone call?',
        cite: 'Rural Kerala · starting in Kottayam',
      },
      {
        type: 'pairs',
        label: 'The Solution',
        heading: 'Find a nearby driver. Call directly. Ride.',
        body: 'Two simple companion apps, one for passengers and one for drivers. There is no dispatch and no commission: the fare is agreed on the call. Every blocker from that bad morning maps to a feature.',
        items: [
          { problem: 'Nobody knows which village drivers are free.', feature: 'Online / Away toggle', detail: 'Drivers mark themselves available, so passengers only see drivers who can come now.' },
          { problem: 'Booking apps need dense driver supply.', feature: 'Direct phone call', detail: 'No dispatch engine. The passenger calls the driver and they agree the fare together.' },
          { problem: 'Children working abroad can\'t drive their parents.', feature: 'Call for someone else', detail: 'A relative finds a driver for Amma and shares the driver\'s details with her.' },
          { problem: 'Older users, Malayalam speakers, weak networks.', feature: 'Malayalam-first and light', detail: 'Language is chosen first, villages can be picked by hand, there\'s a slow-network state, and touch targets are 48px.' },
          { problem: 'Getting into a stranger\'s car.', feature: 'Verified drivers', detail: 'Drivers upload documents for approval. Passengers see ratings and trip counts.' },
          { problem: 'A call that rings out leaves you stuck.', feature: '“Did you get a ride?”', detail: 'When the passenger returns from the call, one question closes the loop. If it failed, they can try the next driver straight away.' },
        ],
      },
      {
        type: 'gallery',
        label: 'Architecture',
        heading: 'Two apps, one network',
        body: 'Passengers find and call a nearby driver. Drivers register once, then simply stay available. I mapped every screen across both apps, 69 in total, before detailing any single flow.',
        images: [
          { src: otoArchitecture, alt: 'Information architecture of the passenger app and driver app, with screen counts per section' },
        ],
      },
      {
        type: 'gallery',
        label: 'Passenger Flow',
        heading: 'From home to a ride',
        body: 'Fourteen steps, most of them a single tap. The call itself happens in the phone\'s own dialer, so it works on a weak signal and needs no app literacy mid-ride. When the passenger comes back, the app asks one question: did you get a ride?',
        images: [
          { src: otoFindCall1, alt: 'Wireframes: home, vehicle type, passenger count, finding drivers and slow network', caption: 'Home, vehicle type, passenger count, plus the loading and slow-network states.' },
          { src: otoFindCall2, alt: 'Wireframes: driver list, driver profile, call confirmation, calling, and did you get a ride', caption: 'Driver list, profile, call confirmation, calling, and the return-to-app check.' },
          { src: otoFindCall3, alt: 'Wireframes: no ride try another driver, ride confirmed, and rating', caption: 'Closing the loop: try another driver, ride confirmed, or rate the driver.' },
        ],
      },
      {
        type: 'gallery',
        label: 'Built for How Villages Work',
        heading: 'Booking for family, and staying visible',
        body: 'A son in Dubai or a daughter in Kochi can find a driver for Amma and share the driver\'s details with her. On the other side, drivers switch between Online, Offline and Away, so they can be found without giving up their stand or their regular customers.',
        images: [
          { src: otoFamily, alt: 'Wireframes for calling a driver on behalf of a family member and sharing the driver details', caption: 'Call for someone else: who needs the ride, their details, and sharing the driver via WhatsApp or SMS.' },
          { src: otoDriverAvailability, alt: 'Driver home wireframes showing Online, Offline and Away states', caption: 'Driver home: one switch between Online, Offline and Away, with today\'s calls, rides and rating.' },
        ],
      },
      {
        type: 'gallery',
        label: 'Edge Cases',
        heading: 'When things go wrong',
        body: 'Every failure state gives one clear next step: no drivers nearby, a driver who doesn\'t answer, no signal, a location that can\'t be found. After reviewing my own first pass, I added screens for gaps in the original brief, including help and emergency, reporting a problem, expiring documents and blocking prank callers. That brought the total to 28 edge-case screens.',
        images: [
          { src: otoEdgeCases, alt: 'Passenger edge-case wireframes: no drivers available, no suitable vehicle, driver unavailable, driver busy', caption: 'Passenger edge cases, each ending in one clear action.' },
          { src: otoReviewGaps, alt: 'Wireframes added after review: optional sign-in, report a problem, help and emergency, family members, rate later', caption: 'Added after review: the gaps in the original brief.' },
        ],
      },
      {
        type: 'gallery',
        label: 'Design System',
        heading: 'Dark-first, with one yellow action per screen',
        body: 'A shared foundation for both apps. Auto Yellow is reserved for the one action that matters on each screen, green for anything live, and charcoal for everything else. Text is never smaller than 16px, touch targets are 48px, contrast meets WCAG AA in both themes, and every style is set in Malayalam as well as English.',
        columns: 2,
        images: [
          { src: otoDsColour, alt: 'Colour usage guidance: yellow for the one action, green for live status', caption: 'Colour usage: about 85% charcoal, 10% yellow, 5% green.' },
          { src: otoDsType, alt: 'Typography: Outfit, Atkinson Hyperlegible and Noto Sans Malayalam', caption: 'Outfit for headings, Atkinson Hyperlegible for names, numbers and plates, Noto Sans Malayalam alongside both.' },
          { src: otoDsContrast, alt: 'Contrast ratios for text and colour pairs', caption: 'Contrast checked in both themes.' },
          { src: otoDsStates, alt: 'Component states for the primary Call driver button', caption: 'Every component state defined, from focus to loading and error.' },
        ],
      },
      {
        type: 'columns',
        label: 'Positioning',
        heading: 'Not another Uber. A phone book of village drivers who are free right now.',
        body: 'City apps need lots of drivers in one place. A village has a few, and people already know them by name. I compared OTO with Uber, Ola, Rapido and Kerala Savaari, and was explicit about where the big apps are still stronger.',
        columns: [
          {
            title: 'Only in OTO',
            items: [
              { title: 'Designed for low density', body: 'Shows the few drivers near a village, by place and landmark, instead of waiting for a match that never comes.' },
              { title: 'Call first, no dispatch', body: 'One phone call books the ride. It works on a weak network, and it\'s how villagers already book.' },
              { title: 'Call for someone else', body: 'Family members anywhere can find a driver for a parent and share the details.' },
              { title: 'Your own drivers', body: 'Saved drivers, verified badges and service areas build trust with people you see again.' },
            ],
          },
          {
            title: 'Where the big apps are stronger',
            items: [
              { title: 'Scale and supply', body: 'Millions of drivers in cities. OTO only works where enough local drivers sign up.' },
              { title: 'Live tracking and in-app pay', body: 'OTO has no live map or in-app payment by design. The ride happens offline.' },
              { title: 'Support and safety tooling', body: 'Big apps run support desks and SOS features. OTO relies on verification and ratings.' },
              { title: 'Fare certainty', body: 'App-set fares avoid haggling. OTO fares are agreed on the call.' },
            ],
          },
        ],
      },
      {
        type: 'text',
        label: 'Business Model',
        heading: 'A directory, not a dispatcher',
        body: [
          'I also tested whether the idea stands up as a business. OTO never sets or collects the fare. That keeps it out of payments, and out of the “my pay got cut” complaint that drove drivers away from Kerala\'s own Savaari app, even at 8% commission.',
          'Instead, drivers pay a small flat subscription to be listed, after a 30-day free trial. That follows the zero-commission model Namma Yatri has proven nationally with more than 1 crore users. Passengers search and call for free. Leaving out live GPS, in-app payments and a dispatch engine keeps the product lean to build and cheap to run.',
          'My verdict: viable as a lean, subscription-funded village directory, but it needs a paid pilot to set the price before it earns a full build.',
        ],
      },
    ],
    outcome: 'OTO is a complete low-fidelity product specification: 69 screens across a passenger app and a driver app, backed by a design system and a business viability study. The next step is to prove it in the field, starting at one stand: interview 10 to 15 drivers at the Changanassery and Kottayam stands, run a one-week trip diary with families (including relatives abroad), and test the Malayalam call flow with passengers over 60.',
    metrics: [
      { value: '69', label: 'Screens across the passenger and driver apps' },
      { value: '28', label: 'Edge cases designed, from no signal to prank callers' },
      { value: '1 call', label: 'From finding a driver to a booked ride' },
    ],
    accent: '#22A45D',
  },
  {
    id: 9, number: '02',
    title: 'NawPay',
    category: 'Fintech · Mobile & Web',
    client: '7EDGE · NawPay',
    year: '2025',
    role: 'UX Designer',
    tools: 'Figma · FigJam',
    mockup: MockupNawPay,
    hero: { image: nawThumb, position: '50% 50%' },
    showcase: {
      statement: 'Making top-ups and payments simple for a whole network.',
      tags: ['Fintech', 'MobileApp', 'WebApp', 'DesignSystem'],
      summary: 'I designed NawPay\'s mobile and web top-up and bundle-recharge flows for every customer type, from distributors and agents to retailers and everyday customers, and unified the experience across platforms.',
      insight: 'Two mobile apps and a web portal on one design system, serving six customer types.',
      background: 'radial-gradient(110% 90% at 100% 0%, #FFD54A 0%, transparent 50%), radial-gradient(120% 100% at 0% 100%, #2f6fd1 0%, transparent 60%), #0b2a5c',
      highlights: [
        { icon: 'users', title: 'Every customer type.', detail: 'Distributors, agents, retailers and customers share one consistent app shell.' },
        { icon: 'phone', title: 'Recharge, done right.', detail: 'Problems show per number before payment, with a clear payable total.' },
        { icon: 'grid', title: 'The network at a glance.', detail: 'Collapsible sales reports with subtotals at every level of the hierarchy.' },
        { icon: 'type', title: 'One design system.', detail: 'Montserrat, a blue-and-yellow palette and documented component states.' },
      ],
    },
    cover: { src: nawPlayMerchant, alt: 'Six NawPay merchant app store screenshots: dashboard, profile, QR payments, mobile recharge, transaction history and agent management' },
    overviewFields: [
      { label: 'Role', value: 'UX Designer at 7EDGE' },
      { label: 'Client', value: 'NawPay' },
      { label: 'Platforms', value: 'Android & iOS apps · Web portal' },
      { label: 'Tools', value: 'Figma · FigJam' },
    ],
    tagline: 'A fintech platform for mobile top-ups, wallets and payments in Afghanistan, designed for every customer type in the network, from distributors and agents to retailers and everyday customers.',
    sections: [
      {
        type: 'text',
        label: 'Overview',
        heading: 'Six kinds of customer, one product.',
        body: [
          'NawPay lets people top up phones, buy bundles, pay by QR, cash out and pay bills from two wallets: an eTop-up wallet for airtime stock and a digital wallet for money. Behind every recharge is a network of master distributors, distributors, sub-distributors, agents and retailers, plus the individual customers they serve.',
          'At 7EDGE I designed the top-up and bundle-recharge flows across mobile and web for each of these customer types, and unified them so the experience feels the same wherever someone starts: in the merchant app, the customer app or the web portal.',
        ],
      },
      {
        type: 'process',
        label: 'Design Process',
        steps: [
          { title: 'Customer types', items: ['Six roles in one network', 'Who sells to whom', 'What each role needs daily'] },
          { title: 'Flows', items: ['Recharge & bundles', 'Bulk transfers', 'Wallets & cash out'] },
          { title: 'Mobile apps', items: ['Merchant app', 'Customer app', 'Edge & empty states'] },
          { title: 'Web portal', items: ['Top-up plans', 'Sales reports', 'Network hierarchy'] },
          { title: 'Design system', items: ['Tokens & type', 'Component states', 'Store-ready assets'] },
        ],
      },
      {
        type: 'notes',
        label: 'Design Challenges',
        heading: 'Money moves on every screen, so mistakes are expensive.',
        body: 'Eight constraints shaped almost every decision in the product.',
        notes: [
          { tone: 'yellow', title: 'Six customer types, one product.', body: 'Agents, retailers, distributors and customers need different tools, but should never feel like they are using different apps.' },
          { tone: 'blue', title: 'Two wallets, easy to confuse.', body: 'eTop-up stock and digital money behave differently, and mixing them up costs money.' },
          { tone: 'pink', title: 'Recharges fail for many reasons.', body: 'Invalid numbers and amounts that break carrier rules need to be caught before anyone pays.' },
          { tone: 'green', title: 'Bulk work at scale.', body: 'Merchants recharge many numbers at once, so uploads must be predictable and forgiving.' },
          { tone: 'purple', title: 'Deep sales hierarchies.', body: 'Distributors need to see performance across every level beneath them, without drowning in rows.' },
          { tone: 'orange', title: 'Trust and verification.', body: 'Approval status, identity and bank details must be clear before money moves.' },
          { tone: 'blue', title: 'Finding the right record.', body: 'Long transaction histories need fast search, filters and helpful empty states.' },
          { tone: 'yellow', title: 'Support without a call.', body: 'Users need to raise, track and follow up on issues inside the app.' },
        ],
      },
      {
        type: 'quote',
        label: 'Problem Statement',
        body: 'Agents, retailers and customers needed one dependable way to top up phones, move money and track every transaction. But each customer type works differently, and a failed or mistaken recharge costs both money and trust.',
        quote: 'How might we give every customer type one clear, consistent way to recharge, pay and keep track, on mobile and on the web?',
        cite: 'NawPay · merchant app, customer app & web portal',
      },
      {
        type: 'tree',
        label: 'From Problems to Solutions',
        heading: 'From constraint to feature.',
        columns: [
          { title: 'Challenge', caption: 'What users struggle with' },
          { title: 'Design principle', caption: 'How we chose to respond' },
          { title: 'What I designed', caption: 'The feature in the product' },
        ],
        rows: [
          ['Different customer types', 'One shell, role-aware content', 'A shared home with wallet cards and quick actions; each user\'s role and code sit under their name.'],
          ['Two balances, easy to confuse', 'Keep money visible', 'eTop-up and digital wallet balances pinned on the home and profile screens.'],
          ['Recharges that fail', 'Catch errors where they happen', 'Per-number messages, like an amount that doesn\'t meet carrier rules, shown before payment, with a payable total.'],
          ['Bulk work at scale', 'Make uploads predictable', 'A guided CSV upload with the column rules, a 100-record limit and a sample file to download.'],
          ['Deep sales hierarchies', 'Collapse, then total', 'A collapsible merchant sales report with subtotals at each level and a grand total for the network.'],
          ['Finding the right record', 'Search, filter, explain', 'Transaction search and filters, plus empty states that say what to do next.'],
        ],
      },
      {
        type: 'flow',
        label: 'User Flow',
        heading: 'From sign-up to a recharge.',
        body: 'The core merchant journey: get in, see your balances, recharge, and check the result.',
        steps: [
          { src: nawSplash, alt: 'NawPay merchant welcome screen with Login and Register', title: 'Welcome', caption: 'Login or register, language first' },
          { src: nawRegister, alt: 'Registration form with name, email and phone number', title: 'Register', caption: 'Only the essentials, with social sign-in' },
          { src: nawHome, alt: 'Merchant home with wallet balances and quick actions', title: 'Home', caption: 'Both balances and key actions up front' },
          { src: nawRecharges, alt: 'Recharge review with per-number error messages and payable amount', title: 'Review recharge', caption: 'Problems flagged per number' },
          { src: nawHistory, alt: 'Transaction history with search, filters and statuses', title: 'Track it', caption: 'Search, filter and see every status' },
        ],
      },
      {
        type: 'gallery',
        label: 'Web Portal',
        heading: 'The same patterns on the web.',
        body: 'Customers can recharge from the web with simple plan selection, while distributors get a reporting view built for their network.',
        images: [
          { src: nawWebTopup, alt: 'Web recharge screen with top-up and bundle plan selection', caption: 'Recharge on the web: pick a top-up amount or a bundle plan, with the price in USD for reference.', width: 1440, height: 1024 },
          { src: nawWebReport, alt: 'Merchant sales report with a collapsible distributor hierarchy and subtotals', caption: 'Merchant sales report: the full distributor hierarchy, collapsible, with subtotals per level and a grand total.', width: 1440, height: 1024 },
        ],
      },
      {
        type: 'screens',
        label: 'More Screens',
        heading: 'Edge cases and empty states.',
        body: 'The screens people only see when something is missing or goes wrong.',
        screens: [
          { src: nawMenu, alt: 'Navigation menu', caption: 'Menu' },
          { src: nawProfile, alt: 'Profile with approval status and wallet balances', caption: 'Profile & approval' },
          { src: nawBulk, alt: 'Bulk transfer CSV upload', caption: 'Bulk transfer' },
          { src: nawBanks, alt: 'List of linked banks', caption: 'Banks' },
          { src: nawBanksEmpty, alt: 'Empty state with Add Bank action', caption: 'Banks, empty state' },
          { src: nawHistoryEmpty, alt: 'Transaction search with no results', caption: 'No results' },
        ],
      },
      {
        type: 'gallery',
        label: 'Design System',
        heading: 'Blue for action, yellow for the brand.',
        body: 'NawPay blue for primary actions, yellow as the brand accent, Montserrat for type, and a documented state for every component, from buttons and inputs to Android and iOS feedback messages.',
        columns: 2,
        images: [
          { src: nawDsColors, alt: 'Primary and secondary colours with shades and tints', caption: 'Primary and secondary colours, with shades and tints.' },
          { src: nawDsSemantic, alt: 'Success, warning, error, information and neutral colours', caption: 'Semantic and neutral colours.' },
          { src: nawDsType, alt: 'Montserrat type scale for headlines, text and buttons', caption: 'Montserrat type scale.' },
          { src: nawDsButtons, alt: 'Primary, secondary and tertiary button states', caption: 'Buttons in every state.' },
          { src: nawDsFeedback, alt: 'Feedback messages for Android and iOS', caption: 'Feedback components for Android and iOS.' },
          { src: nawDsInputs, alt: 'Text and phone number inputs in each state', caption: 'Inputs, from inactive to error and disabled.' },
        ],
      },
      {
        type: 'gallery',
        label: 'High-Fidelity Design',
        heading: 'The customer app.',
        body: 'The customer app brings the same patterns to individual users: wallets at a glance, a personal QR code, mobile top-ups, and support tickets they can follow from start to finish.',
        images: [
          { src: nawPlayCustomer, alt: 'Seven NawPay customer app store screenshots', caption: 'Customer app store screenshots.', width: 2400, height: 589 },
        ],
      },
    ],
    outcome: 'NawPay\'s merchant app, customer app and web portal now share one design language, so a distributor, an agent or a customer recognises the same patterns wherever they start. Store-ready screenshots were prepared for both apps.',
    metrics: [
      { value: '6', label: 'Customer types, from master distributors to individual customers' },
      { value: '3', label: 'Surfaces: merchant app, customer app and web portal' },
      { value: '1', label: 'Shared design system with documented component states' },
    ],
    accent: '#144EA2',
  },
  {
    id: 10, number: '03',
    title: 'NexaHR',
    category: 'SaaS · HR Management',
    client: 'NexaHR',
    year: '2025',
    role: 'UX Designer',
    tools: 'Figma · FigJam',
    mockup: MockupNexaHR,
    hero: { image: nexaThumb, position: '50% 50%' },
    showcase: {
      statement: 'Running a whole company\'s HR from one calm workspace.',
      tags: ['SaaS', 'WebApp', 'Responsive', 'DesignSystem'],
      summary: 'I designed NexaHR, an HR platform for growing companies: workforce analytics, employees, attendance, time off, workplans and KPI reviews, from the marketing page and 30-day trial to the mobile app.',
      insight: '100+ screens across 19 flows, on one design system with its own illustration set.',
      background: 'radial-gradient(110% 90% at 100% 0%, #FF8A2B 0%, transparent 55%), radial-gradient(110% 90% at 0% 100%, #6B1F5C 0%, transparent 60%), #1d1218',
      highlights: [
        { icon: 'grid', title: 'Insight on day one.', detail: 'Demographics, lifecycle trends and a leave calendar on a single dashboard.' },
        { icon: 'users', title: 'The whole workforce.', detail: 'Departments, job roles and employees, with clear empty and no-result states.' },
        { icon: 'check', title: 'Everyday self-service.', detail: 'Clock in, request time off, plan the week and track KPIs without asking HR.' },
        { icon: 'type', title: 'One friendly system.', detail: 'Tonal palettes, Poppins type, documented components and a set of illustrations.' },
      ],
    },
    cover: { src: nexaDashboardLifecycle, alt: 'NexaHR dashboard showing workforce lifecycle analytics: total employees, new hires, resignations, terminations and a trends chart' },
    overviewFields: [
      { label: 'Role', value: 'UX Designer' },
      { label: 'Platform', value: 'Web app · Mobile responsive · Marketing site' },
      { label: 'Scope', value: '19 flows · 100+ screens · Design system' },
      { label: 'Tools', value: 'Figma · FigJam' },
    ],
    tagline: 'An HR management platform that brings a company\'s people, time and performance into one place, for admins, managers and every employee.',
    sections: [
      {
        type: 'text',
        label: 'Overview',
        heading: 'One place for people, time and performance.',
        body: [
          'Small and growing companies often run HR across spreadsheets, chat threads and a separate tool for each job: one for attendance, another for leave, another for reviews. Nobody gets a full picture, and employees have to ask HR for things they should be able to do themselves.',
          'NexaHR brings this into a single workspace. Admins set up the company, its departments, roles and policies. Managers see how the workforce is changing. Employees clock in, request time off, plan their week and follow their KPIs.',
        ],
      },
      {
        type: 'process',
        label: 'Product Scope',
        steps: [
          { title: 'Get started', items: ['Marketing page', '30-day trial sign-up', 'Admin login'] },
          { title: 'Set up', items: ['Company details', 'Working hours', 'Departments & job roles'] },
          { title: 'People', items: ['Employees', 'Profiles', 'Resignations & exits'] },
          { title: 'Time', items: ['Attendance & overtime', 'Time off & policies', 'Workplans'] },
          { title: 'Insight', items: ['Dashboard', 'KPI evaluation', 'Report settings'] },
        ],
      },
      {
        type: 'gallery',
        label: 'Getting Started',
        heading: 'From first visit to a free trial.',
        body: 'The marketing page leads with one promise and one field. Sign-up asks only for personal and company basics before starting a 30-day trial, and admins log in to a calm, illustrated screen.',
        columns: 2,
        images: [
          { src: nexaMarketing, alt: 'NexaHR marketing page: Experience Effortless HR Management, with an email field and a 30 Days Trial button', caption: 'Marketing page: one headline, one field, one trial button.' },
          { src: nexaSignup, alt: 'Create your account form with personal and company details', caption: 'Sign-up: just the essentials to start the trial.' },
          { src: nexaLogin, alt: 'Admin login screen with email, password and an illustration', caption: 'Admin login.' },
          { src: nexaCompanyDetails, alt: 'Administration page with company details: name, phone, language, country, time zone, currency and logo', caption: 'First setup: company details and working hours.' },
        ],
      },
      {
        type: 'gallery',
        label: 'Dashboard',
        heading: 'The workforce at a glance.',
        body: 'Three views answer the questions HR asks most: who works here, how the team is changing, and who is away. Overview cards sit above the detail, and every chart can be filtered.',
        images: [
          { src: nexaDashboardLifecycle, alt: 'Workforce lifecycle analytics with hires, resignations and terminations over time', caption: 'Lifecycle analytics: hires, resignations and terminations over time.' },
          { src: nexaDashboardCalendar, alt: 'Team leave calendar for October with colour-coded leave types', caption: 'Leave and attendance calendar, colour-coded by leave type.' },
        ],
      },
      {
        type: 'gallery',
        label: 'Workforce',
        heading: 'Every list has a next step.',
        body: 'Departments, job roles and employees share one pattern: search, filter, act. When a list is empty or a search finds nothing, an illustration explains why and offers the one action that helps.',
        columns: 2,
        images: [
          { src: nexaEmployees, alt: 'Resigned and exited employees table with resignation statuses', caption: 'Employees, filtered to resignations and exits, with clear statuses.' },
          { src: nexaEmptyEmployees, alt: 'Empty employees state with an Add Employee button', caption: 'Empty state: a friendly nudge to add the first employee.' },
          { src: nexaNoResults, alt: 'No employees found after a search', caption: 'No results: try a different search.' },
          { src: nexaReportSettings, alt: 'Report settings with toggles for three reports', caption: 'Report settings: choose which reports are generated.' },
        ],
      },
      {
        type: 'gallery',
        label: 'Self-Service',
        heading: 'Things employees can do without asking HR.',
        body: 'Attendance shows the working hours and overtime policy next to a single Clock In button. Time off puts pending requests and leave balances first. Workplans let people submit the week ahead and see when it is approved.',
        columns: 2,
        images: [
          { src: nexaAttendance, alt: 'Attendance overview with a Clock In action and the overtime policy', caption: 'Attendance: clock in, and see the overtime rules up front.' },
          { src: nexaTimeOff, alt: 'Time off page with pending requests and leave balance charts', caption: 'Time off: pending requests and balances by leave type.' },
          { src: nexaWorkplan, alt: 'Workplan with planned and expected hours and daily tasks', caption: 'Workplan: planned hours, expected hours and daily tasks.' },
        ],
      },
      {
        type: 'screens',
        label: 'Mobile',
        heading: 'The same workspace, in your pocket.',
        body: 'Every flow is responsive. On mobile, a bottom bar keeps the most-used areas one tap away, and clocking in checks that you are at the workplace before you can confirm.',
        screens: [
          { src: nexaMHome, alt: 'Mobile marketing page', caption: 'Marketing page' },
          { src: nexaMTimeOff, alt: 'Mobile time off with leave balances', caption: 'Time off' },
          { src: nexaMClockIn, alt: 'Mobile clock in with a location check on a map', caption: 'Clock in, location aware' },
          { src: nexaMProfile, alt: 'Mobile employee profile', caption: 'Profile' },
          { src: nexaMWorkplanEmpty, alt: 'Mobile workplan with no results after filtering', caption: 'Workplan, filtered empty' },
        ],
      },
      {
        type: 'gallery',
        label: 'Design System',
        heading: 'Warm orange, deep plum, and a cast of characters.',
        body: 'A token-based system with tonal palettes for primary orange, secondary plum and tertiary teal, a Poppins type scale with baseline and emphasised styles, and components from buttons and FABs to date pickers and lists. A custom illustration set gives empty, success, error and 404 states the same friendly voice.',
        columns: 2,
        images: [
          { src: nexaDsColour, alt: 'Colour guidance: tonal palettes and light theme roles', caption: 'Tonal palettes and light-theme colour roles.' },
          { src: nexaDsType, alt: 'Typography scale with baseline and emphasised styles', caption: 'Type scale, baseline and emphasised.' },
          { src: nexaDsIllustrations, alt: 'Illustration set for done, oh no, no data, greetings and a 404 page', caption: 'Illustrations for every state.' },
          { src: nexaDsLogo, alt: 'NexaHR logo', caption: 'The NexaHR mark.' },
        ],
      },
    ],
    outcome: 'NexaHR is a complete, responsive HR product design: from the marketing page and free trial through company setup, workforce management, attendance, time off, workplans and KPI evaluation, all built on one design system with its own illustration set.',
    metrics: [
      { value: '19', label: 'Flows, from sign-up to KPI evaluation' },
      { value: '100+', label: 'Screens and states across web and mobile' },
      { value: '1', label: 'Design system with a custom illustration set' },
    ],
    accent: '#F37A20',
  },
  {
    id: 6, number: '04',
    title: 'Eventurox',
    category: 'Agency Website · Live',
    client: 'Event U Rox',
    year: '2024',
    role: 'Product Designer',
    tools: 'Figma',
    duration: 'Live',
    hideFields: ['Duration'],
    url: 'https://www.eventurox.in/',
    mockup: MockupEventurox,
    hero: { image: eventuroxThumb, position: '50% 50%' },
    cover: { src: eventuroxHome, alt: 'Eventurox.in home page: Commited to Drive, Beyond experiences. Into impact, over a concert photo' },
    showcase: {
      statement: 'Showing, not telling, what 15 years of events look like.',
      tags: ['Website', 'Events', 'Live'],
      summary: 'I designed a new website for an events agency that runs conferences, brand activations and concerts for TCS, Oracle, Amazon, Airbus and Bosch, but whose old site showed none of it.',
      insight: '15 years, 75+ brands and 3,500+ experiences, finally visible online.',
      background: 'radial-gradient(120% 90% at 0% 100%, #f59e0b 0%, transparent 55%), radial-gradient(90% 80% at 100% 0%, #b45309 0%, transparent 60%), #1c1310',
      highlights: [
        { icon: 'images', title: 'Proof over claims.', detail: 'A bold, editorial Featured section puts real event photography front and center.' },
        { icon: 'grid', title: 'A showcase of past work.', detail: 'A scrollable gallery of past events backs every claim with evidence.' },
        { icon: 'search', title: 'Services, sorted.', detail: 'MICE, exhibitions, brand activations and artist management, so enterprise buyers find what matters fast.' },
        { icon: 'globe', title: 'Live and working.', detail: 'Eventurox.in is now the agency\'s primary digital presence.' },
      ],
    },
    tagline: 'The digital home for an experiential events agency — designed to show, not just tell, what 15 years of concerts and corporate events looks like.',
    overview: 'Event U Rox is an experiential events agency that plans and runs large-scale corporate events, conferences, trade shows, brand activations, and concerts for enterprise clients like TCS, Oracle, Amazon, Airbus, and Bosch — but their old website didn\'t reflect any of that. I designed a new site that leads with visual proof over claims: a bold, editorial "Featured" section puts real event photography front and center, backed by a scrollable showcase of past work, with services organised into clear categories (MICE, exhibitions, brand activations, artist management) so enterprise buyers can quickly find what\'s relevant to them.',
    outcome: 'Eventurox.in is live and now serves as the agency\'s primary digital presence, representing 15 years in the industry, 75+ brands served, and 3,500+ experiences delivered.',
    metrics: [
      { value: '15 yrs', label: 'Agency track record showcased' },
      { value: '75+', label: 'Brand clients featured' },
      { value: '3,500+', label: 'Past experiences represented' },
    ],
    accent: '#f59e0b',
  },
  {
    id: 8, number: '05',
    title: 'CamAI',
    category: 'Mobile App · AI',
    client: 'Personal Project',
    year: '2026',
    role: 'UX/UI Designer',
    tools: 'Figma · FigJam',
    hideFields: ['Duration'],
    mockup: MockupCamAI,
    hero: { image: camThumb, position: '50% 50%' },
    showcase: {
      statement: 'An AI photo director that lives inside the camera.',
      tags: ['MobileApp', 'AI', 'iOS', 'Android'],
      summary: 'I designed CamAI, a camera and photo editor where pose ideas and presets that suit the scene appear in the viewfinder, and a Lightroom-style editor is one tap away.',
      insight: '21 screens for iOS and Android: onboarding, an AI camera, a pro editor with masks and generative remove, a library and sharing.',
      background: 'radial-gradient(120% 90% at 0% 100%, #8b5cf6 0%, transparent 55%), radial-gradient(90% 80% at 100% 0%, #db2777 0%, transparent 55%), #140f24',
      highlights: [
        { icon: 'pin', title: 'Reads the scene.', detail: 'Golden hour, beach, mountain trail: suggestions start from where you are.' },
        { icon: 'camera', title: 'Never leave the camera.', detail: 'Pose guides and live presets appear right in the viewfinder.' },
        { icon: 'sliders', title: 'A real editor.', detail: 'Presets, light, colour mixer and AI masks, modelled on Lightroom and Photoshop.' },
        { icon: 'check', title: 'Native on both.', detail: 'One design system, built to iOS and Material 3 conventions.' },
      ],
    },
    cover: { src: camCover, alt: 'Three CamAI screens: a pose guide on a mountain trail, the AI camera at golden hour, and the preset editor' },
    overviewFields: [
      { label: 'Role', value: 'UX/UI Designer' },
      { label: 'Platform', value: 'iOS & Android' },
      { label: 'Scope', value: '21 screens · Preset system · Design system' },
      { label: 'Tools', value: 'Figma · FigJam' },
    ],
    tagline: 'An AI camera and photo editor that suggests poses and presets based on where you are, without ever leaving the camera.',
    sections: [
      {
        type: 'text',
        label: 'Overview',
        heading: 'Getting a good photo shouldn\'t take three apps.',
        body: [
          'Most people take a photo, open Pinterest for pose ideas, retake it, then jump into Lightroom or a filter app to find a look that suits the scene. Every switch breaks the moment, and the help they need lives everywhere except the camera.',
          'CamAI brings that help to the moment of capture. It reads the scene (light, place, subject) and suggests a pose and a preset in the viewfinder. When the shot is taken, a pro-grade editor is one tap away, with every AI change shown as sliders the user can adjust.',
        ],
      },
      {
        type: 'pairs',
        label: 'Problem → Response',
        heading: 'Every app switch, answered in the camera.',
        items: [
          { problem: 'People don\'t know how to pose, so they look up ideas in another app.', feature: 'Pose guide', detail: 'Suggested poses for the spot, with a target outline and a live match score.' },
          { problem: 'Filters are picked after the moment, often one that fights the light.', feature: 'Live presets', detail: 'Looks chosen for the scene, previewed live before you press the shutter.' },
          { problem: 'Pro editors are powerful but intimidating on a phone.', feature: 'Readable editor', detail: 'Lightroom-style panels with plain labels, centred sliders and one-tap Auto.' },
          { problem: 'AI edits feel like a black box.', feature: 'Visible AI', detail: 'Every AI change is listed and shown as sliders, so it can be undone or tuned.' },
          { problem: 'Strangers and cars ruin travel photos.', feature: 'Generative remove', detail: 'Distractions are detected and removed in one tap, or brushed by hand.' },
        ],
      },
      {
        type: 'process',
        label: 'Process',
        heading: 'From references to a native app.',
        body: 'I studied how people shoot and edit today, borrowed proven patterns from Lightroom, Photoshop and the iOS and Android cameras, and designed one system that runs natively on both platforms.',
        steps: [
          { title: 'Discover', items: ['Shooting & editing habits', 'Lightroom, Photoshop, VSCO', 'Native camera apps'] },
          { title: 'Define', items: ['Capture-to-edit flow', 'When AI should speak', 'Platform conventions'] },
          { title: 'Design', items: ['21 hi-fi screens', 'Preset system', 'Design system'] },
          { title: 'Test', items: ['Prototype sessions', 'Suggestion timing', 'One-hand reach'] },
        ],
      },
      {
        type: 'flow',
        label: 'Onboarding',
        heading: 'Three steps, and it already knows your style.',
        body: 'Onboarding explains why each permission helps, notes that scene detection runs on the device, and asks people to pick looks they love so the first suggestions already feel personal.',
        steps: [
          { src: camIosWelcome, alt: 'Welcome screen: See the shot before you take it, over a photo of a woman with a film camera on a beach', title: 'Welcome', caption: 'One promise, one button.' },
          { src: camIosPermissions, alt: 'Permissions screen explaining camera, location and photos access, with an on-device privacy note', title: 'Permissions', caption: 'Each permission says what it unlocks.' },
          { src: camIosStyle, alt: 'Pick looks you love: a grid of six photos in different styles, three selected', title: 'Pick your style', caption: 'Seeds the AI with your taste.' },
        ],
      },
      {
        type: 'flow',
        label: 'AI Camera',
        heading: 'Suggestions that come to you.',
        body: 'The camera detects the scene and shows it as a small chip. A single tip and a row of live presets sit above the shutter, never more. Opening Poses shows a target outline and a match score, and can take the photo automatically when you hit the pose.',
        steps: [
          { src: camIosCamera, alt: 'AI camera at golden hour on a beach with a scene chip, face focus, a posing tip and live preset thumbnails', title: 'Scene-aware camera', caption: 'Golden hour · beach · backlit.' },
          { src: camIosPose, alt: 'Pose guide on a mountain trail with a target outline, a skeleton over the subject and suggested poses', title: 'Pose guide', caption: 'Target outline and a live match score.' },
          { src: camIosLive, alt: 'Live presets on a sunset photo, Golden Glow marked as the AI pick with a strength slider', title: 'Live presets', caption: 'Preview the look before the shot.' },
          { src: camIosReview, alt: 'Before and after split of a portrait with a list of three automatic fixes', title: 'Instant review', caption: 'Every auto-fix is listed.' },
        ],
      },
      {
        type: 'gallery',
        label: 'Preset System',
        heading: 'Presets you can read.',
        body: 'Presets are modelled on Lightroom presets and Photoshop adjustment layers. Each look is a recipe of real sliders, so it can be learned, tuned and saved as your own. The AI pick is highlighted for the scene, never applied silently.',
        images: [
          { src: camPresetSystem, alt: 'One sunset photo shown in eight presets, from Original to B&W Classic, each with its slider recipe', caption: 'One photo, eight looks, each a readable slider recipe.' },
        ],
      },
      {
        type: 'flow',
        label: 'Pro Editor',
        heading: 'Lightroom power, phone-sized.',
        body: 'The editor follows the order photographers already know: presets, light, colour, masks. Sliders are centred for plus and minus values, the histogram stays in view, and AI masks select the sky, subject or background in one tap. Generative remove finds distractions and cleans them up.',
        steps: [
          { src: camIosPresets, alt: 'Editor with a portrait, preset categories and the Kodak 200 preset selected at 85 percent', title: 'Presets', caption: 'For you, Portrait, Film, Travel, B&W.' },
          { src: camIosLight, alt: 'Light panel with a histogram and sliders for exposure, contrast, highlights, shadows and blacks', title: 'Light', caption: 'Centred sliders and an Auto button.' },
          { src: camIosColor, alt: 'Colour mixer on a Kerala backwaters photo with hue, saturation and luminance sliders for greens', title: 'Colour mixer', caption: 'HSL per colour, with tips.' },
          { src: camIosMasks, alt: 'AI sky mask over a mountain lake photo with Sky, Subject, Background and Brush masks', title: 'AI masks', caption: 'Sky, subject or background in one tap.' },
          { src: camIosRemove, alt: 'Generative remove highlighting people and a parked car behind two travellers', title: 'Generative remove', caption: 'Distractions found for you.' },
        ],
      },
      {
        type: 'screens',
        label: 'Library & Sharing',
        heading: 'Organised by trip, shared without the location.',
        body: 'The library groups photos by place and trip, and can turn a trip into a matching set. Preset packs are suggested for where you are, and any photo\'s look can be copied into a new preset. Sharing removes GPS data by default.',
        screens: [
          { src: camIosLibrary, alt: 'Library grouped into Alleppey backwaters and Paris weekend', caption: 'Library' },
          { src: camIosPacks, alt: 'Presets: create from a photo, trip packs for Kerala and my presets', caption: 'Preset packs' },
          { src: camIosExport, alt: 'Save and share sheet with JPEG, HEIC and DNG, quality, remove location and share targets', caption: 'Save & share' },
        ],
      },
      {
        type: 'gallery',
        label: 'iOS & Android',
        heading: 'One design, native on both.',
        body: 'The layout and components are shared, but each platform keeps its own conventions: Dynamic Island, SF-style type and iOS switches on iPhone; Roboto, Material 3 chips, the pill navigation indicator and the gesture bar on Android.',
        images: [
          { src: camPlatforms, alt: 'The camera and editor screens on iOS and Android side by side', caption: 'Camera and editor on iOS and Android.' },
        ],
      },
      {
        type: 'screens',
        label: 'Android',
        heading: 'The Android app.',
        body: 'The same flows, built to Material 3.',
        screens: [
          { src: camAndCamera, alt: 'Android AI camera at golden hour', caption: 'Camera' },
          { src: camAndPose, alt: 'Android pose guide', caption: 'Pose guide' },
          { src: camAndPresets, alt: 'Android preset editor', caption: 'Presets' },
          { src: camAndMasks, alt: 'Android AI sky mask', caption: 'AI masks' },
          { src: camAndLibrary, alt: 'Android library', caption: 'Library' },
          { src: camAndExport, alt: 'Android save and share sheet', caption: 'Save & share' },
        ],
      },
      {
        type: 'gallery',
        label: 'Design System',
        heading: 'Dark by default, AI in one gradient.',
        body: 'A dark UI keeps the photo in focus. The violet-to-pink gradient appears only where AI acts, so users always know when the app is making a suggestion. Glass chips stay readable over any photo, and every control is sized for one-handed use.',
        columns: 2,
        images: [
          { src: camDsFoundations, alt: 'Colour tokens, the AI gradient and the Sora, Inter and Roboto type scale', caption: 'Foundations: colour tokens, AI gradient, type.' },
          { src: camDsComponents, alt: 'Buttons, shutter, glass chips, tabs, sliders and preset tiles', caption: 'Components: buttons, chips, sliders, preset tiles.' },
        ],
      },
      {
        type: 'text',
        label: 'Credits',
        body: 'Photography in the screens is from Unsplash, by Katie Drazdauskaite, Eryk Piotr Munk, Chris Leipelt, JR Clavant, Meg Wagener, Justin Buisson, Alessio Furlan, Dixit Dhinakaran, Meriç Dağlı, Ajmal MK, Rohit Dey and others.',
      },
    ],
    outcome: 'CamAI is a complete iOS and Android design, from onboarding through an AI camera, pose guide, live presets and a Lightroom-style editor to the library and sharing, built on one design system. Prototype testing shaped when suggestions appear, keeping the camera fast and uncluttered.',
    metrics: [
      { value: '21', label: 'Hi-fi screens across iOS and Android' },
      { value: '0', label: 'App switches needed for pose and preset ideas' },
      { value: '8', label: 'Readable presets in the starter system' },
    ],
    accent: '#8b5cf6',
  },
]
