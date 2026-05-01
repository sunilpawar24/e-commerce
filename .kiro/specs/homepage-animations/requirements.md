u,momentum svia its Scrollrigger plugin.

Tatially pr:FamrMoton coninuesto (nimateresence)`whileInView` imationsthat ar arady workig correcy. GSAP taks or the scrolprogress br (replacig the exsng brke `ueTransform`binding), implemens te hero prallax effec(which is currently declared ut nver applied i th JSX), and handles any addionalscll-linkedanmaion.The unused `sRef` and the unused `heoY`/`heroOpacty` FramMotion transforms are removed as art of this featre and  Reactequirement 1: Dependency Installation

**User Story:** As a developer, I want the rd aniation libraries added to the project, so that GSAP and Lis are available as importable modules.

#### AccepanceCriteria

. THE project SHALL include `gsap` as a production dependency in `client/package.json`.
2. THE project SHALL include `lenis` as a production dependency in `client/package.json`.
3. WHEN both packages are installed, THE project SHALL build without errors using `vite build`.

---

### Requirement 2targeting the document scroll container 3out.
4. THE Animation_Controller SHALL use `gsap.context()` scoped to the Homepage root element to manage all animations, ensuring automatic cleanup when the cmponent nmouns4Nlavslid senirely to t`AnmatPresence`handle dNOT register  wGSAP twfortt evet563. THE Homepage SHALL remove the existing Framer Motion `useTransform` binding on the Scroll_Progress_Bar's `scaleX` property, replacing it with the GSAP-driven animation defined in criteria 1 and 2.
7 THE HomepageSHALL remove the unused `heroY` and `heroOpacity` Framer Motion transforms and the unused `scrollRef`, replacing the parallax behaviour with the GSAP ScrollTrigger implementation defined in criteria 1 and 2.
4. 8