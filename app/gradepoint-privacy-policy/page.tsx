import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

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
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'GradePoint Privacy Policy',
        item: policyUrl,
      },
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

      <main className="policy-page">
        {/* HERO SECTION */}
        <section className="policy-hero">
          <div className="hero-bg" aria-hidden="true" />
          <div className="grid-overlay" aria-hidden="true" />

          <div className="policy-hero-inner">
            <p className="policy-eyebrow">// Legal &amp; Compliance</p>
            <h1 className="policy-title">Privacy Policy — GradePoint</h1>
            <p className="section-sub">
              Privacy and data handling disclosures for the GradePoint Android mobile application.
            </p>

            <div className="policy-meta-badges">
              <span className="policy-badge">
                Effective Date: <strong>November 18, 2026</strong>
              </span>
              <span className="policy-badge">
                Developer: <strong>CodeBySohaib</strong>
              </span>
              <span className="policy-badge">
                Platform: <strong>Android Utility App</strong>
              </span>
              <span className="policy-badge">
                Storage: <strong>100% Local Device</strong>
              </span>
            </div>
          </div>
        </section>

        {/* POLICY CONTENT CONTAINER */}
        <div className="policy-container">
          {/* SUMMARY CALLOUT */}
          <div className="policy-highlight-card">
            <p>
              <strong>Summary:</strong> GradePoint is an offline-first student utility application developed by{' '}
              <strong>CodeBySohaib</strong>. Your privacy is paramount: all academic records stay 100% on your local
              device. We operate no external databases, collect no personal identification, and require zero user
              accounts or registrations.
            </p>
          </div>

          {/* 1. OVERVIEW */}
          <section id="overview" className="policy-section">
            <div className="policy-section-header">
              <span className="policy-section-num">01.</span>
              <h2 className="policy-section-title">Overview</h2>
            </div>
            <p>
              GradePoint is a student GPA/CGPA calculator utility application engineered and maintained by{' '}
              <strong>CodeBySohaib</strong> (
              <a
                href="https://codebysohaib.dev"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--cyan)' }}
              >
                https://codebysohaib.dev
              </a>
              ). The application is built to help secondary and university students calculate Semester Grade Point
              Average (SGPA), Cumulative Grade Point Average (CGPA), credit hour distributions, and target GPA goals.
            </p>
            <p>
              We respect your privacy and believe educational utility tools should be accessible without barriers.
              GradePoint <strong>does not require user accounts, logins, or registration</strong>. You can use all core
              calculator and tracking features immediately without providing your name, email address, password, or
              phone number.
            </p>
          </section>

          {/* 2. DATA STORED LOCALLY ON YOUR DEVICE */}
          <section id="local-storage" className="policy-section">
            <div className="policy-section-header">
              <span className="policy-section-num">02.</span>
              <h2 className="policy-section-title">Data Stored Locally on Your Device</h2>
            </div>
            <p>
              GradePoint is designed with a strictly <strong>local-first architecture</strong>. All academic records and
              inputs entered by the user are stored 100% locally within the private, sandboxed application storage of
              your physical device:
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
                <strong>SGPA &amp; CGPA Calculations:</strong> Calculated semester averages and cumulative degree totals.
              </li>
              <li>
                <strong>Target GPA Calculations:</strong> Target goals, credit hour requirements, and forecasting data.
              </li>
            </ul>
            <p>
              <strong>Zero External Server Uploads:</strong> None of these academic records are ever uploaded to,
              synchronized with, or stored on any external server, cloud database, or remote infrastructure owned or
              operated by CodeBySohaib. All formulas and calculation algorithms execute entirely on your device.
            </p>
            <p>
              <strong>Data Deletion &amp; Control:</strong> Because your data resides exclusively on your local hardware,
              uninstalling the GradePoint application or clearing the application storage via your device settings (
              <em>Settings &gt; Apps &gt; GradePoint &gt; Storage &gt; Clear Storage</em>) permanently and irreversibly
              erases all saved local data.
            </p>
          </section>

          {/* 3. THIRD-PARTY SERVICES & ADVERTISING (GOOGLE ADMOB) */}
          <section id="third-party-admob" className="policy-section">
            <div className="policy-section-header">
              <span className="policy-section-num">03.</span>
              <h2 className="policy-section-title">Third-Party Services &amp; Advertising (Google AdMob)</h2>
            </div>
            <p>
              To keep GradePoint completely free for all students without charging fees or subscriptions, the application
              displays advertisements powered by <strong>Google AdMob</strong> (a mobile advertising service operated
              by Google LLC).
            </p>
            <p>
              The Google AdMob SDK integrated into GradePoint may automatically collect and process certain non-personal
              device identifiers to serve, personalize, and measure advertisements:
            </p>
            <div className="policy-table-wrapper">
              <table className="policy-table">
                <thead>
                  <tr>
                    <th style={{ width: '35%' }}>Collected Information</th>
                    <th style={{ width: '65%' }}>Purpose &amp; Handling</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Android Advertising ID (AAID)</strong>
                    </td>
                    <td>Non-personal device identifier used for frequency capping, ad measurement, and anti-fraud.</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>IP Address</strong>
                    </td>
                    <td>Used by Google AdMob to derive coarse geographic location (country/city level) for regional ads.</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Ad Interaction Data</strong>
                    </td>
                    <td>Metrics on ad impressions, clicks, viewability, and user engagement.</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Crash Logs &amp; Diagnostics</strong>
                    </td>
                    <td>Technical SDK performance data to diagnose stability and prevent application crashes.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              All data processed by Google AdMob is handled in strict accordance with Google&apos;s Privacy Policy. For
              full details, please review:
            </p>
            <ul>
              <li>
                <strong>Google Privacy Policy:</strong>{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--cyan)' }}
                >
                  https://policies.google.com/privacy
                </a>
              </li>
              <li>
                <strong>How Google uses information from sites or apps:</strong>{' '}
                <a
                  href="https://policies.google.com/technologies/partner-sites"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--cyan)' }}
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

          {/* 4. PERMISSIONS */}
          <section id="permissions" className="policy-section">
            <div className="policy-section-header">
              <span className="policy-section-num">04.</span>
              <h2 className="policy-section-title">Permissions</h2>
            </div>
            <p>
              GradePoint only requests standard, non-sensitive Android network permissions strictly necessary to load
              advertisements through Google AdMob:
            </p>
            <div className="policy-table-wrapper">
              <table className="policy-table">
                <thead>
                  <tr>
                    <th style={{ width: '40%' }}>Permission</th>
                    <th style={{ width: '40%' }}>Usage</th>
                    <th style={{ width: '20%' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <code>android.permission.INTERNET</code>
                    </td>
                    <td>Allows the app to fetch advertisements from AdMob servers.</td>
                    <td>
                      <span className="badge-tag-green">Required (Network)</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <code>android.permission.ACCESS_NETWORK_STATE</code>
                    </td>
                    <td>Checks if an active internet connection exists before requesting ads.</td>
                    <td>
                      <span className="badge-tag-green">Required (Network)</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <code>Contacts &amp; Accounts</code>
                    </td>
                    <td>Not accessed or requested.</td>
                    <td>
                      <span className="badge-tag-red">Not Accessed</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <code>Camera &amp; Microphone</code>
                    </td>
                    <td>Not accessed or requested.</td>
                    <td>
                      <span className="badge-tag-red">Not Accessed</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <code>Location (GPS / Coarse)</code>
                    </td>
                    <td>Not accessed or requested.</td>
                    <td>
                      <span className="badge-tag-red">Not Accessed</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <code>Photos, Media &amp; Files</code>
                    </td>
                    <td>Not accessed or requested.</td>
                    <td>
                      <span className="badge-tag-red">Not Accessed</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              GradePoint does not access sensitive hardware sensors, contacts, files, or media. All GPA calculations
              function offline without requiring an active network connection.
            </p>
          </section>

          {/* 5. CHILDREN'S PRIVACY */}
          <section id="childrens-privacy" className="policy-section">
            <div className="policy-section-header">
              <span className="policy-section-num">05.</span>
              <h2 className="policy-section-title">Children&apos;s Privacy</h2>
            </div>
            <p>
              GradePoint is intended for secondary school, high school, and higher-education students aged{' '}
              <strong>13 and older</strong>. The application is not directed at children under the age of 13.
            </p>
            <p>
              GradePoint does not knowingly collect, solicit, or store personal information from children under 13.
              Because the application does not feature account registration or external server uploads, no identifying
              data is retained. If a parent or guardian discovers that a child under 13 has provided personal
              information, please contact us immediately at{' '}
              <a href="mailto:codebysohaib@gmail.com" style={{ color: 'var(--cyan)' }}>
                codebysohaib@gmail.com
              </a>{' '}
              so we can take appropriate corrective action.
            </p>
          </section>

          {/* 6. CHANGES TO THIS POLICY */}
          <section id="changes-to-policy" className="policy-section">
            <div className="policy-section-header">
              <span className="policy-section-num">06.</span>
              <h2 className="policy-section-title">Changes to This Policy</h2>
            </div>
            <p>
              We may update this Privacy Policy from time to time to reflect modifications in our application, legal
              requirements, or Google AdMob policies. Any updates will be posted directly on this page with a revised{' '}
              <strong>&quot;Effective Date&quot;</strong> at the top.
            </p>
            <p>
              Users are encouraged to review this page periodically to stay informed about how GradePoint protects user
              privacy. Continued use of GradePoint following the posting of changes constitutes acceptance of the
              updated Privacy Policy.
            </p>
          </section>

          {/* 7. CONTACT US */}
          <section id="contact-us" className="policy-section">
            <div className="policy-section-header">
              <span className="policy-section-num">07.</span>
              <h2 className="policy-section-title">Contact Us</h2>
            </div>
            <p>
              If you have any questions, suggestions, or compliance inquiries regarding this Privacy Policy or
              GradePoint, please feel free to reach out:
            </p>

            <div className="policy-contact-box">
              <div className="policy-contact-item">
                <span className="policy-contact-label">Developer</span>
                <span className="policy-contact-value">CodeBySohaib (Muhammad Sohaib Asif)</span>
              </div>
              <div className="policy-contact-item">
                <span className="policy-contact-label">Official Website</span>
                <a
                  href="https://codebysohaib.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="policy-contact-value"
                >
                  https://codebysohaib.dev
                </a>
              </div>
              <div className="policy-contact-item">
                <span className="policy-contact-label">Privacy &amp; Support Email</span>
                <a href="mailto:codebysohaib@gmail.com" className="policy-contact-value">
                  codebysohaib@gmail.com
                </a>
              </div>
              <div className="policy-contact-item">
                <span className="policy-contact-label">Application</span>
                <span className="policy-contact-value">GradePoint — Student GPA/CGPA Calculator</span>
              </div>
            </div>
          </section>

          {/* BOTTOM NAVIGATION */}
          <div className="policy-back-bar">
            <Link href="/" className="nav-cta" style={{ textDecoration: 'none' }}>
              &larr; Return to Portfolio
            </Link>
            <span style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: 'var(--muted)' }}>
              GradePoint by CodeBySohaib
            </span>
          </div>
        </div>
      </main>

      <Footer hideAffiliation={true} />
    </>
  );
}
