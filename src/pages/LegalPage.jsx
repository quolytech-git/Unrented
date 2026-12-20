import './Pages.css'

const EMAIL = 'quolytech@gmail.com'
const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
const Out = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer">{children}</a>
)

export default function LegalPage() {
  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow subpage-eyebrow">[ LEGAL ]</span>
          <h1 className="display-section">
            Legal<span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">Last updated: 20 December 2026</p>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container legal-stack">
          <div id="privacy" className="legal-block">
            <span className="mono-label case-label">01 — PRIVACY POLICY</span>
            <h2 className="legal-heading">Privacy Policy</h2>
            <p>
              This policy explains what personal data Unrented
              (unrented.quolytech.com) collects, why, and what you can do about
              it. It covers this website only. Tools you install on your own
              server are run by you, and we receive no data from them through
              this website.
            </p>

            <h3>Who we are</h3>
            <p>
              Unrented is run by QuolyTech, Rruga Stavri Themeli, Tirana 1001,
              Albania. QuolyTech decides how your data is used and is the data
              controller. For any privacy question or request, write to <Mail />.
            </p>

            <h3>What we collect and why</h3>
            <ul>
              <li>
                <strong>Accounts.</strong> Your name, email address, handle, the
                date you joined and, if you use a password, a one-way hash of
                it. We need these to create your account and sign you in.
                Legal basis: our contract with you.
              </li>
              <li>
                <strong>Upvotes.</strong> Which tools you upvoted. Others see only
                the total. Legal basis: our contract with you.
              </li>
              <li>
                <strong>Contact and support messages.</strong> What you enter in
                the form: your message and, depending on the form, your name,
                email address, budget, services and repository link. We use it
                to answer you. Legal basis: steps you ask for before a contract,
                or our legitimate interest in answering and fixing problems.
              </li>
              <li>
                <strong>Project submissions.</strong> The name, handle,
                repository link and project details you send. We use them to
                review the project. If you are logged in, we link it to your
                account so you can follow the review. If we approve it, the
                project details are published on this website. Legal basis: our legitimate interest in running
                the catalog you asked to join.
              </li>
              <li>
                <strong>New tool alerts.</strong> Your email address and chosen
                topic, only if you sign up for alerts. Legal basis: your
                consent, which you can withdraw at any time by writing to us.
              </li>
              <li>
                <strong>Security data.</strong> Your IP address and basic request
                details, handled by our server and hosting provider. To stop
                abuse we also keep a temporary count of requests under a code
                derived from your IP address. Legal basis: our legitimate
                interest in keeping the service secure.
              </li>
            </ul>
            <p>
              Required form fields are marked or must be filled in to continue.
              You do not have to give us this data, but without it we cannot
              provide that feature. We make no automated decisions with legal or
              similarly significant effects, and we do no profiling.
            </p>

            <h3 id="sign-in">Signing in with Google, GitHub or GitLab</h3>
            <p>
              If you choose one of these, that provider sends us your account ID
              there, your name and your verified email address. GitHub also
              sends your username, which becomes your handle, and lets us read
              the email addresses on your account so we can find your verified
              primary one. We store only the account ID, name, primary email
              address and handle. We never receive your password there, and we
              do not keep the access token.
            </p>
            <p>
              We use this data, including data received from Google, only to
              create your account and sign you in. We do not sell it, use it for
              advertising, or use it to train AI models. It is shared only with
              the hosting provider that stores it for us, or where the law
              requires it. You can remove our access at any time in your
              Google, GitHub or GitLab account settings. To delete the data we
              hold, write to us.
            </p>

            <h3>Who receives your data</h3>
            <ul>
              <li>
                <strong>Hostinger</strong> hosts our website, database and email.
              </li>
              <li>
                <strong>Google, GitHub or GitLab</strong>, if you sign in with
                them. Their own privacy policies apply.
              </li>
              <li>
                <strong>Google Fonts, Framer and Unsplash</strong> deliver fonts
                and images. Your browser contacts them directly when pages load,
                so they receive your IP address and browser details. Legal
                basis: our legitimate interest in presenting the website.
              </li>
              <li>
                <strong>Authorities or advisers</strong>, where the law requires
                it or we need to protect legal rights.
              </li>
            </ul>
            <p>
              We do not sell personal data, or share it for advertising. This
              website does not take payments and collects no card details.
            </p>

            <h3>Transfers to other countries</h3>
            <p>
              We are based in Albania, and our providers may handle data in the
              European Union, the United States and other countries. Where the
              law requires protection for a transfer, we rely on an adequacy
              decision or on standard contractual clauses. Write to us to ask
              about the safeguards used or to get a copy.
            </p>

            <h3>How long we keep it</h3>
            <ul>
              <li>Accounts and upvotes: until you ask us to delete your account.</li>
              <li>
                Messages: for as long as needed to deal with your request and any
                follow-up or legal claim.
              </li>
              <li>
                Submissions: while under review and, if published, while the
                project is listed. We keep a record of reviewed submissions to
                manage the catalog, until you ask us to delete it and we have no
                legal reason to keep it.
              </li>
              <li>Alerts: until you unsubscribe.</li>
              <li>
                Request counts: each covers ten minutes and is deleted during
                routine clean-up after that.
              </li>
            </ul>

            <h3>Your rights</h3>
            <p>
              Under Albanian Law No. 124/2024 on Personal Data Protection and,
              where they apply, the EU and UK GDPR, you can ask us to:
            </p>
            <ul>
              <li>give you a copy of your data, or move it to another service;</li>
              <li>correct it or delete it;</li>
              <li>limit how we use it.</li>
            </ul>
            <p>
              <strong>
                You can also object to any use based on our legitimate interests,
                and withdraw consent at any time.
              </strong>{' '}
              Withdrawing consent does not affect what was done before. People in
              other places, including some US states, may have similar rights,
              and we will not treat you worse for using them.
            </p>
            <p>
              Write to <Mail />. It is free, and we reply within 30 days. If a
              request is complex we may need longer, as the law allows, and will
              tell you why within those 30 days. We may ask you to confirm who
              you are.
            </p>
            <p>
              You can complain to the Albanian{' '}
              <Out href="https://idp.al">
                Information and Data Protection Commissioner
              </Out>
              , or to the data protection authority where you live, and you can go
              to court.
            </p>

            <h3>Children</h3>
            <p>
              Unrented is not meant for anyone under 16. If you believe a child
              has given us personal data, tell us and we will delete it.
            </p>

            <h3>Security and changes</h3>
            <p>
              Connections to this website are encrypted, passwords are stored
              only as hashes, and access to the data is restricted. No system is
              perfectly secure. If a breach puts you at risk, we will notify you
              and the authorities as the law requires. If we change this policy,
              we will update the date above, and we will tell account holders
              about important changes before they apply.
            </p>
          </div>

          <div id="terms" className="legal-block">
            <span className="mono-label case-label">02 — TERMS OF USE</span>
            <h2 className="legal-heading">Terms of Use</h2>
            <p>
              These terms are between you and QuolyTech, Tirana, Albania, and
              apply when you use this website.
            </p>
            <ul>
              <li>
                <strong>Open-source tools.</strong> Each tool is covered by the
                license in its own repository. Some are made by other people.
                Review the code and commands before you run them.
              </li>
              <li>
                <strong>Your account.</strong> Give accurate details, keep your
                password safe, and use the website only if you are at least 16.
                You can ask us to close your account at any time.
              </li>
              <li>
                <strong>Your submissions.</strong> Submit only projects you have
                the right to share. You keep your rights, and allow us to show
                the name, description and links you send us. We may decline or
                remove a listing.
              </li>
              <li>
                <strong>Fair use.</strong> Do not break the law, harm the
                service, try to get around its security, or submit malicious
                code. We may suspend accounts that do.
              </li>
              <li>
                <strong>Our content.</strong> The Unrented and QuolyTech names
                and logos belong to QuolyTech. Other names belong to their
                owners, and naming them does not mean they endorse us.
              </li>
              <li>
                <strong>No guarantees.</strong> The website is free and provided
                as it is. As far as the law allows, we do not promise that it
                will always be available or free of errors, and we are not liable
                for losses from using it.
              </li>
              <li>
                <strong>Paid work.</strong> Any work you hire QuolyTech for is
                covered by a separate agreement.
              </li>
              <li>
                <strong>Law.</strong> Albanian law applies and the courts of
                Tirana are responsible.
              </li>
            </ul>
            <p>
              Nothing here limits liability that cannot be limited by law, or
              takes away rights that consumers have where they live, including
              the right to use their local courts. Questions: <Mail />.
            </p>
          </div>

          <div id="cookies" className="legal-block">
            <span className="mono-label case-label">03 — COOKIES</span>
            <h2 className="legal-heading">Cookie Notice</h2>
            <p>
              We use no advertising or analytics cookies. We store two things in
              your browser:
            </p>
            <ul>
              <li>
                <strong>unrented</strong>, a cookie that keeps you signed in and
                protects the sign-in process. It is needed for the website to
                work and ends with your browser session.
              </li>
              <li>
                <strong>unrented_sub_dismissed</strong>, a local storage entry
                that remembers you closed or completed the alerts pop-up. It stays
                until you clear this website&apos;s data.
              </li>
            </ul>
            <p>
              Our hosting provider may also set cookies strictly needed for
              security. Google, GitHub and GitLab set their own cookies when you
              visit their sign-in pages.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
