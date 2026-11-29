import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import TagChip from '@/components/TagChip';
import Callout from '@/components/Callout';
import SpotlightCard from '@/components/SpotlightCard';
import Button from '@/components/Button';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://codebysohaib.dev';
const policyUrl = `${siteUrl}/gradepoint-privacy-policy`;

export const metadata: Metadata = {
  title: 'Privacy Policy — GradePoint',
  description:
    'Privacy Policy for GradePoint Android application developed by CodeBySohaib. 100% local device storage, zero user registration, and transparent Google AdMob disclosures.',
  alternates: {
    canonical: policyUrl,
  },
  openGraph: {
    title: 'Privacy Policy — GradePoint | CodeBySohaib',
    description:
      'Official Privacy Policy for GradePoint Android application developed by CodeBySohaib. 100% local device storage, zero user accounts, and transparent Google AdMob disclosures.',
    url: policyUrl,
    type: 'website',
    siteName: 'CodeBySohaib',
    images: [
      {
        url: `${siteUrl}/profile.jpeg`,
        width: 1200,
        height: 630,
        alt: 'GradePoint Privacy Policy - CodeBySohaib',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy — GradePoint | CodeBySohaib',
    description:
      'Official Privacy Policy for GradePoint Android application developed by CodeBySohaib.',
    creator: '@codebysohaib',
    images: [`${siteUrl}/profile.jpeg`],
  },
};

export default function GradePointPrivacyPolicyPage() {
  const policyJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'PrivacyPolicy',
    name: 'Privacy Policy — GradePoint',
    headline: 'Privacy Policy for GradePoint Android Application',
    description:
      'Official Privacy Policy for GradePoint Android mobile application developed by CodeBySohaib.',
    url: policyUrl,
    datePublished: '2026-11-18',
    dateModified: '2026-11-18',
    publisher: {
      '@type': 'Organization',
      name: 'CodeBySohaib',
      url: siteUrl,
      logo: `${siteUrl}/logo.png`,
    },
    inLanguage: 'en-US',
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'GradePoint Privacy Policy', item: policyUrl },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(policyJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />

      <main className="article-shell policy-shell">
        <div className="hero-orb hero-orb--violet" aria-hidden="true" />

        <header className="article-header">
          <nav className="article-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>GradePoint Privacy Policy</span>
          </nav>

          <div className="article-tags-row">
            <TagChip accent="violet">Legal &amp; Compliance</TagChip>
            <TagChip accent="peach">Android Application</TagChip>
            <TagChip>100% Local Storage</TagChip>
          </div>

          <h1 className="article-h1">Privacy Policy — GradePoint</h1>
          <p className="article-deck">
            Effective Date: November 18, 2026 · Developed by CodeBySohaib (codebysohaib.dev)
          </p>
        </header>

        <div className="policy-prose-wrap">
          <article className="prose">
            <Callout variant="info" title="Summary">
              <p>
                <strong>GradePoint</strong> is an offline-first student utility application developed by{' '}
                <strong>CodeBySohaib</strong>. All academic records stay 100% on your local device. We operate no
                external databases, collect no personal identification, and require zero user accounts or registrations.
              </p>
            </Callout>

            <section id="overview">
              <h2 className="prose-h2">
                <span>1. Overview</span>
                <a href="#overview" className="heading-anchor" aria-label="Link to Overview">#</a>
              </h2>
              <p>
                GradePoint is a student GPA/CGPA calculator utility application engineered and maintained by{' '}
                <strong>CodeBySohaib</strong> (
                <a href="https://codebysohaib.dev" target="_blank" rel="noopener noreferrer">
                  https://codebysohaib.dev
                </a>
                ). The application is built to help secondary and higher-education students calculate Semester Grade
                Point Average (SGPA), Cumulative Grade Point Average (CGPA), credit hour distributions, and target GPA
                goals.
              </p>
              <p>
                We respect your privacy and believe educational utility tools should be accessible without barriers.
                GradePoint <strong>does not require user accounts, logins, or registration</strong>. You can use all
                core calculator and tracking features immediately without providing your name, email address, password, or
                phone number.
              </p>
            </section>

            <hr />

            <section id="local-storage">
              <h2 className="prose-h2">
                <span>2. Data Stored Locally on Your Device</span>
                <a href="#local-storage" className="heading-anchor" aria-label="Link to Local Storage">#</a>
              </h2>
              <p>
                GradePoint is designed with a strictly <strong>local-first architecture</strong>. All academic records
                and inputs entered by the user are stored 100% locally within the private, sandboxed application
                storage of your physical device:
              </p>
              <ul>
                <li>
                  <strong>Subject &amp; Course Names:</strong> Optional course titles entered to organize your semesters.
                </li>
                <li>
                  <strong>Credit Hours:</strong> Numerical credit weightings assigned to individual subjects.
                </li>
                <li>
                  <strong>Marks &amp; Grades:</strong> Obtained scores, percentages, letter grades, and grade point
                  equivalents.
                </li>
                <li>
                  <strong>SGPA &amp; CGPA Calculations:</strong> Calculated semester averages and cumulative totals.
                </li>
                <li>
                  <strong>Target GPA Calculations:</strong> Target goals, credit hour requirements, and forecasting
                  data.
                </li>
              </ul>
              <p>
                <strong>Zero External Server Uploads:</strong> None of these academic records are ever uploaded to,
                synchronized with, or stored on any external server, cloud database, or remote infrastructure owned or
                operated by CodeBySohaib. All formulas and calculation algorithms execute entirely on your device.
              </p>
              <p>
                <strong>Data Deletion &amp; Control:</strong> Because your data resides exclusively on your local
                hardware, uninstalling the GradePoint application or clearing the application storage via your device
                settings (<em>Settings &gt; Apps &gt; GradePoint &gt; Storage &gt; Clear Storage</em>) permanently and
                irreversibly erases all saved local data.
              </p>
            </section>

            <hr />

            <section id="third-party-admob">
              <h2 className="prose-h2">
                <span>3. Third-Party Services &amp; Advertising (Google AdMob)</span>
                <a href="#third-party-admob" className="heading-anchor" aria-label="Link to AdMob">#</a>
              </h2>
              <p>
                To keep GradePoint completely free for all students without charging fees or subscriptions, the
                application displays advertisements powered by <strong>Google AdMob</strong> (a mobile advertising
                service operated by Google LLC).
              </p>
              <p>
                The Google AdMob SDK integrated into GradePoint may automatically collect and process certain
                non-personal device identifiers to serve, personalize, and measure advertisements:
              </p>
              <div className="prose-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Collected Information</th>
                      <th>Purpose &amp; Handling</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Android Advertising ID (AAID)</strong></td>
                      <td>Non-personal device identifier used for frequency capping, ad measurement, and anti-fraud.</td>
                    </tr>
                    <tr>
                      <td><strong>IP Address</strong></td>
                      <td>Used by Google AdMob to derive coarse geographic location (country/city level) for regional ads.</td>
                    </tr>
                    <tr>
                      <td><strong>Ad Interaction Data</strong></td>
                      <td>Metrics on ad impressions, clicks, viewability, and user engagement.</td>
                    </tr>
                    <tr>
                      <td><strong>Crash Logs &amp; Diagnostics</strong></td>
                      <td>Technical SDK performance data to diagnose stability and prevent application crashes.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                All data processed by Google AdMob is handled in strict accordance with Google’s Privacy Policy:
              </p>
              <ul>
                <li>
                  <strong>Google Privacy Policy:</strong>{' '}
                  <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                    https://policies.google.com/privacy
                  </a>
                </li>
                <li>
                  <strong>How Google uses information from sites or apps:</strong>{' '}
                  <a
                    href="https://policies.google.com/technologies/partner-sites"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    https://policies.google.com/technologies/partner-sites
                  </a>
                </li>
              </ul>
              <p>
                <strong>Opting Out of Personalized Ads:</strong> You can inspect, reset, or delete your Android
                Advertising ID at any time through your device settings:{' '}
                <em>Settings &gt; Google &gt; Ads &gt; Reset advertising ID or Delete advertising ID</em>.
              </p>
            </section>

            <hr />

            <section id="permissions">
              <h2 className="prose-h2">
                <span>4. Permissions</span>
                <a href="#permissions" className="heading-anchor" aria-label="Link to Permissions">#</a>
              </h2>
              <p>
                GradePoint only requests standard, non-sensitive Android network permissions strictly necessary to load
                advertisements through Google AdMob:
              </p>
              <div className="prose-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Permission</th>
                      <th>Usage</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>android.permission.INTERNET</code></td>
                      <td>Allows the app to fetch advertisements from AdMob servers.</td>
                      <td><TagChip accent="violet">Required (Network)</TagChip></td>
                    </tr>
                    <tr>
                      <td><code>android.permission.ACCESS_NETWORK_STATE</code></td>
                      <td>Checks if an active internet connection exists before requesting ads.</td>
                      <td><TagChip accent="violet">Required (Network)</TagChip></td>
                    </tr>
                    <tr>
                      <td><code>Contacts &amp; Accounts</code></td>
                      <td>Not accessed or requested.</td>
                      <td><TagChip>Not Accessed</TagChip></td>
                    </tr>
                    <tr>
                      <td><code>Camera &amp; Microphone</code></td>
                      <td>Not accessed or requested.</td>
                      <td><TagChip>Not Accessed</TagChip></td>
                    </tr>
                    <tr>
                      <td><code>Location (GPS / Coarse)</code></td>
                      <td>Not accessed or requested.</td>
                      <td><TagChip>Not Accessed</TagChip></td>
                    </tr>
                    <tr>
                      <td><code>Photos, Media &amp; Files</code></td>
                      <td>Not accessed or requested.</td>
                      <td><TagChip>Not Accessed</TagChip></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                GradePoint does not access sensitive hardware sensors, contacts, files, or media. All GPA calculations
                function offline without requiring an active network connection.
              </p>
            </section>

            <hr />

            <section id="childrens-privacy">
              <h2 className="prose-h2">
                <span>5. Children’s Privacy</span>
                <a href="#childrens-privacy" className="heading-anchor" aria-label="Link to Children's Privacy">#</a>
              </h2>
              <p>
                GradePoint is intended for secondary school, high school, and higher-education students aged{' '}
                <strong>13 and older</strong>. The application is not directed at children under the age of 13.
              </p>
              <p>
                GradePoint does not knowingly collect, solicit, or store personal information from children under 13.
                Because the application does not feature account registration or external server uploads, no identifying
                data is retained. If a parent or guardian discovers that a child under 13 has provided personal
                information, please contact us immediately at{' '}
                <a href="mailto:codebysohaib@gmail.com">codebysohaib@gmail.com</a> so we can take appropriate corrective
                action.
              </p>
            </section>

            <hr />

            <section id="changes-to-policy">
              <h2 className="prose-h2">
                <span>6. Changes to This Policy</span>
                <a href="#changes-to-policy" className="heading-anchor" aria-label="Link to Changes to This Policy">#</a>
              </h2>
              <p>
                We may update this Privacy Policy from time to time to reflect modifications in our application, legal
                requirements, or Google AdMob policies. Any updates will be posted directly on this page with a revised{' '}
                <strong>“Effective Date”</strong> at the top.
              </p>
              <p>
                Users are encouraged to review this page periodically to stay informed about how GradePoint protects user
                privacy. Continued use of GradePoint following the posting of changes constitutes acceptance of the
                updated Privacy Policy.
              </p>
            </section>

            <hr />

            <section id="contact-us">
              <h2 className="prose-h2">
                <span>7. Contact Us</span>
                <a href="#contact-us" className="heading-anchor" aria-label="Link to Contact Us">#</a>
              </h2>
              <p>
                If you have any questions, suggestions, or compliance inquiries regarding this Privacy Policy or
                GradePoint, please feel free to reach out:
              </p>

              <SpotlightCard className="policy-contact-card">
                <div className="policy-contact-grid">
                  <div>
                    <span className="policy-contact-label">Developer</span>
                    <p className="policy-contact-val">CodeBySohaib (Muhammad Sohaib Asif)</p>
                  </div>
                  <div>
                    <span className="policy-contact-label">Official Website</span>
                    <p className="policy-contact-val">
                      <a href="https://codebysohaib.dev" target="_blank" rel="noopener noreferrer">
                        https://codebysohaib.dev
                      </a>
                    </p>
                  </div>
                  <div>
                    <span className="policy-contact-label">Privacy &amp; Support Email</span>
                    <p className="policy-contact-val">
                      <a href="mailto:codebysohaib@gmail.com">codebysohaib@gmail.com</a>
                    </p>
                  </div>
                  <div>
                    <span className="policy-contact-label">Application</span>
                    <p className="policy-contact-val">GradePoint — Student GPA/CGPA Calculator</p>
                  </div>
                </div>
              </SpotlightCard>
            </section>

            <div className="policy-return-row">
              <Button href="/" variant="ghost">
                &larr; Return to Portfolio
              </Button>
            </div>
          </article>
        </div>
      </main>

      <Footer hideAffiliation={true} />
    </>
  );
}
