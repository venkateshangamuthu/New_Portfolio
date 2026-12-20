# Venkatesh A — Portfolio

Extract the ZIP into new_portfolio. Open dist/index.html directly in Chrome or Edge. It embeds React, the portrait, styles and the public résumé. Only external links require internet. To deploy, serve the dist folder as a static site.

## Edit locally

Install Node 22 or newer. From this directory run:

    npm.cmd install
    npm.cmd run dev

After edits, run npm.cmd run build to regenerate the standalone dist/index.html. On macOS or Linux use npm instead of npm.cmd.

main.tsx contains the profile-specific project order, project summaries, links, skills, achievements and certifications. style.css controls typography, layout and motion. Replace portrait.png with a transparent portrait of similar proportions or Venkatesh.pdf with a public résumé, then rebuild. Keep the asset paths unchanged for the standalone builder.

## Before publishing

Confirm the project roles, repository links and résumé statistics. Gallery.tsx contains the certificate order and captions. The numbered files in certs contain matching PDF originals and JPEG previews. The NPTEL scores appear under Highlights. All 14 originals are embedded. Edit Skills.tsx for the six skills categories. Check the PDF contents before publishing publicly. The public résumé is a reformatted summary without a phone number. The portrait is AI-retouched. Sound is opt-in. Reduced motion follows the device setting.



TalentPulse AI and ParentPlus use pair.jpg. The other six project illustrations use posters.jpg. Questions.tsx searches curated answers and project data locally without an API key.

Coding.tsx uses the 20 December 2026 snapshot. GitHub cell intensities and the LeetCode trend are manually traced from screenshots. No per-contest values are inferred. CodeChef solved total supplied by the profile owner.

Sound.tsx synthesizes original effects locally with Web Audio. Start with Sound off, then click it on the intro to hear the theme. The adjacent sliders open volume, ambience and replay. M toggles all sound outside text fields. The ambience preference is preserved while muted for this visit. Audio starts disabled after each reload.

Journey.tsx contains the career timeline and email links. The main address opens Gmail compose. Open mail app uses the device mail handler. The final milestone is a future goal.
