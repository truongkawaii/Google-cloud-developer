import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s48: Section = {
  id: "48-release-management-in-google-cloud",
  number: "48",
  group: "devops",
  videoCount: 8,
  estMinutes: 56,
  scenarios: [
    { situation: { en: "Short downtime is acceptable and you want the cheapest, simplest release with no extra infra.", vi: "Chấp nhận downtime ngắn và muốn cách phát hành rẻ, đơn giản nhất, không thêm hạ tầng." }, answer: { en: "Recreate", vi: "Recreate" }, why: { en: "Recreate terminates V1 then deploys V2 — there is downtime but no extra infrastructure, and only one version is ever live so no backward-compat is needed.", vi: "Recreate dừng V1 rồi deploy V2 — có downtime nhưng không thêm hạ tầng, và luôn chỉ một version live nên không cần tương thích ngược." } },
    { situation: { en: "Roll out V2 with zero downtime and no extra infrastructure, accepting a slower release.", vi: "Triển khai V2 với zero downtime và không thêm hạ tầng, chấp nhận phát hành chậm hơn." }, answer: { en: "Rolling", vi: "Rolling" }, why: { en: "Rolling updates instances batch by batch so there is no downtime and no extra infra, but it is slow and needs backward-compatible dependencies.", vi: "Rolling cập nhật instance theo từng lô nên không downtime và không thêm hạ tầng, nhưng chậm và cần phụ thuộc tương thích ngược." } },
    { situation: { en: "Validate a brand-new feature with a small percentage of real users before full release.", vi: "Kiểm chứng một tính năng mới với một phần nhỏ người dùng thật trước khi phát hành toàn bộ." }, answer: { en: "A/B testing", vi: "A/B testing" }, why: { en: "A/B testing routes a percentage of users to the new feature to see if metrics improve; keep it if good, else revert. It is a canary corollary focused on the feature.", vi: "A/B testing định tuyến một phần người dùng tới tính năng mới để xem chỉ số có tốt lên không; giữ nếu tốt, không thì quay lại. Là hệ quả của canary, tập trung vào tính năng." } },
    { situation: { en: "Why must dependencies be backward-compatible during rolling, canary, blue-green and shadow releases?", vi: "Vì sao phụ thuộc phải tương thích ngược khi phát hành rolling, canary, blue-green và shadow?" }, answer: { en: "Two versions are live at once", vi: "Hai version cùng live một lúc" }, why: { en: "In these strategies V1 and V2 run simultaneously, so any shared database or service must work with both versions at the same time.", vi: "Trong các chiến lược này V1 và V2 chạy đồng thời, nên mọi database hay dịch vụ dùng chung phải hoạt động với cả hai version cùng lúc." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Release Management in Google Cloud",
    vi: "Quản lý phát hành trong Google Cloud",
  },
  summary: {
    en: "Release management is how you move from V1 to V2 in production. Goals differ per app: zero downtime, only one version live at a time, minimize cost/infrastructure, or test with real production traffic first. Best practices: small incremental changes and automation. Key deployment strategies: RECREATE (terminate V1, deploy V2 — downtime, no extra infra, no backward-compat needed); ROLLING (update instances in batches/window size — zero downtime, no extra infra, slow, needs backward-compat); ROLLING WITH ADDITIONAL BATCH (rolling but add extra instances first so capacity never drops); CANARY (V2 to a small subset, test with live traffic, then roll out the rest); BLUE-GREEN (parallel V2 environment, instant switch, easy rollback, but doubles infra); plus A/B TESTING (route a % of users to test a feature) and SHADOW TESTING (mirror real traffic to V2 without serving it — needs stubbing of side-effects like payments). Whenever two versions are live at once, your dependencies (databases/services) must be backward-compatible. On GCP: Managed Instance Groups use 'gcloud compute instance-groups managed rolling-action start-update' with maxSurge / maxUnavailable (and canary via versions); App Engine uses --no-promote, traffic splitting (--splits) and --migrate; GKE uses Deployment strategy RollingUpdate/Recreate (maxSurge/maxUnavailable), with Istio/Anthos Service Mesh or Spinnaker for canary/blue-green.",
    vi: "Quản lý phát hành là cách bạn chuyển từ V1 sang V2 trên production. Mục tiêu khác nhau theo app: zero downtime, chỉ một version live tại một thời điểm, giảm chi phí/hạ tầng, hoặc test với lưu lượng production thật trước. Best practice: thay đổi nhỏ tăng dần và tự động hoá. Các chiến lược chính: RECREATE (dừng V1, deploy V2 — có downtime, không thêm hạ tầng, không cần tương thích ngược); ROLLING (cập nhật instance theo lô/window size — zero downtime, không thêm hạ tầng, chậm, cần tương thích ngược); ROLLING WITH ADDITIONAL BATCH (rolling nhưng thêm instance mới trước để không sụt công suất); CANARY (V2 lên một nhóm nhỏ, test bằng lưu lượng thật, rồi triển khai phần còn lại); BLUE-GREEN (môi trường V2 song song, chuyển tức thì, rollback dễ, nhưng gấp đôi hạ tầng); cùng A/B TESTING (định tuyến % người dùng để thử tính năng) và SHADOW TESTING (nhân bản lưu lượng thật tới V2 mà không phục vụ — cần stub các side-effect như thanh toán). Khi hai version cùng live, các phụ thuộc (database/dịch vụ) phải tương thích ngược. Trên GCP: Managed Instance Group dùng 'gcloud compute instance-groups managed rolling-action start-update' với maxSurge / maxUnavailable (và canary qua versions); App Engine dùng --no-promote, chia traffic (--splits) và --migrate; GKE dùng strategy Deployment RollingUpdate/Recreate (maxSurge/maxUnavailable), với Istio/Anthos Service Mesh hoặc Spinnaker cho canary/blue-green.",
  },
  simpleExplain: {
    en: `Releasing a new app version (V2) is like swapping out the menu at a restaurant while customers are still eating. There are different ways to do it.
Recreate is the simplest: close the kitchen, swap the menu, reopen. Cheapest, but customers wait during the closed time (downtime).
Rolling means you change a few tables to the new menu at a time until everyone is switched, so the place never closes, but it takes a while.
Canary is when you give the new dish to just a few brave customers first to see if they like it, then serve it to everyone if it goes well.
Blue-green is building a whole second restaurant with the new menu next door, then flipping a switch to send everyone there at once, and if it flops you flip back instantly. Great, but you pay for two restaurants for a while.
A/B testing tries a new dish on some customers to compare, and shadow testing secretly cooks the new dish too but never serves it, just to test the kitchen.
Key rule: whenever the old and new menu run at the same time, the shared kitchen (your database) must work for both.`,
    vi: `Phát hành phiên bản mới (V2) giống như thay thực đơn nhà hàng trong lúc khách vẫn đang ăn. Có nhiều cách để làm.
Recreate là cách đơn giản nhất: đóng bếp, thay thực đơn, mở lại. Rẻ nhất, nhưng khách phải chờ trong lúc đóng cửa (downtime).
Rolling là bạn đổi vài bàn sang thực đơn mới mỗi lần cho tới khi tất cả đều đổi, nên quán không bao giờ đóng cửa, nhưng làm hơi lâu.
Canary là cho món mới tới vài khách gan dạ trước để xem họ có thích không, nếu ổn thì mới phục vụ cho tất cả.
Blue-green là dựng hẳn một nhà hàng thứ hai với thực đơn mới ngay bên cạnh, rồi bật công tắc đưa tất cả khách sang đó cùng lúc, nếu hỏng thì bật ngược lại ngay. Rất tiện, nhưng phải trả tiền cho hai nhà hàng một thời gian.
A/B testing thử món mới trên một nhóm khách để so sánh, còn shadow testing thì lén nấu món mới luôn nhưng không phục vụ, chỉ để thử bếp.
Quy tắc quan trọng: hễ thực đơn cũ và mới cùng chạy một lúc thì cái bếp dùng chung (database của bạn) phải làm việc được với cả hai.`,
  },
  deepDive: {
    what: {
      en: "Release management is how you safely move an app from version 1 to version 2 in production. The main strategies are Recreate (stop V1, deploy V2), Rolling (update instances batch by batch), Rolling with additional batch, Canary (V2 to a small subset first), and Blue-green (a full parallel V2 you switch to at once). Alongside them sit A/B testing (route a percentage of users to a feature) and Shadow testing (mirror real traffic to V2 without serving it).",
      vi: "Quản lý phát hành là cách bạn chuyển an toàn một app từ version 1 sang version 2 trên production. Các chiến lược chính là Recreate (dừng V1, deploy V2), Rolling (cập nhật instance theo từng lô), Rolling with additional batch, Canary (V2 lên một nhóm nhỏ trước), và Blue-green (một bản V2 song song đầy đủ rồi chuyển sang cùng lúc). Bên cạnh đó là A/B testing (định tuyến một phần người dùng tới một tính năng) và Shadow testing (nhân bản lưu lượng thật tới V2 mà không phục vụ).",
    },
    why: {
      en: "Deploying a new version is risky: a bad release can cause downtime, lose data or hit every user at once. These strategies trade off downtime, cost, speed and risk so you can pick the right balance for each app. Choosing well lets you ship often with confidence and roll back quickly when something breaks.",
      vi: "Triển khai phiên bản mới rất rủi ro: một bản lỗi có thể gây downtime, mất dữ liệu hoặc ảnh hưởng mọi người dùng cùng lúc. Các chiến lược này đánh đổi giữa downtime, chi phí, tốc độ và rủi ro để bạn chọn cân bằng phù hợp cho từng app. Chọn đúng giúp bạn phát hành thường xuyên một cách tự tin và rollback nhanh khi có sự cố.",
    },
    when: {
      en: "Pick by your constraints: downtime acceptable and cheapest = Recreate; zero downtime with no extra infra but slower = Rolling; never drop capacity = Rolling with additional batch; test on live traffic before full rollout = Canary; instant switch and easy rollback (if you can pay double infra) = Blue-green. A key rule: whenever two versions are live at once (rolling, canary, blue-green, shadow) your shared database/services MUST be backward-compatible; only Recreate avoids this.",
      vi: "Chọn theo ràng buộc: chấp nhận downtime và rẻ nhất = Recreate; zero downtime không thêm hạ tầng nhưng chậm hơn = Rolling; không sụt công suất = Rolling with additional batch; test trên lưu lượng thật trước khi triển khai toàn bộ = Canary; chuyển tức thì và rollback dễ (nếu trả nổi gấp đôi hạ tầng) = Blue-green. Quy tắc then chốt: khi hai version cùng live (rolling, canary, blue-green, shadow) thì database/dịch vụ dùng chung PHẢI tương thích ngược; chỉ Recreate tránh được điều này.",
    },
    how: {
      en: "On Managed Instance Groups use gcloud compute instance-groups managed rolling-action start-update with maxSurge and maxUnavailable, and canary via --canary-version. On App Engine use gcloud app deploy --no-promote then traffic splitting (--splits) or --migrate. On GKE set the Deployment strategy to RollingUpdate or Recreate (maxSurge/maxUnavailable), and do canary/blue-green with Istio/Anthos Service Mesh or Spinnaker. Always favor small incremental changes and automation.",
      vi: "Trên Managed Instance Group dùng gcloud compute instance-groups managed rolling-action start-update với maxSurge và maxUnavailable, và canary qua --canary-version. Trên App Engine dùng gcloud app deploy --no-promote rồi chia traffic (--splits) hoặc --migrate. Trên GKE đặt strategy Deployment là RollingUpdate hoặc Recreate (maxSurge/maxUnavailable), và làm canary/blue-green bằng Istio/Anthos Service Mesh hoặc Spinnaker. Luôn ưu tiên thay đổi nhỏ tăng dần và tự động hoá.",
    },
    examples: [
      { en: "A small internal tool used only at night uses Recreate because a few minutes of downtime is fine and it is the cheapest option.", vi: "Một công cụ nội bộ chỉ dùng ban đêm dùng Recreate vì vài phút downtime không sao và đó là cách rẻ nhất." },
      { en: "A web API uses a rolling update with maxUnavailable=0 and maxSurge=2 so capacity never dips while V2 rolls out.", vi: "Một web API dùng rolling update với maxUnavailable=0 và maxSurge=2 để công suất không sụt khi V2 triển khai." },
      { en: "A team sends 5% of traffic to V2 as a canary; error rates look fine, so they finish the rollout to 100%.", vi: "Một đội đưa 5% traffic sang V2 làm canary; tỷ lệ lỗi ổn nên họ hoàn tất triển khai lên 100%." },
      { en: "A bank uses blue-green so it can flip all traffic to V2 instantly and flip straight back if the release misbehaves.", vi: "Một ngân hàng dùng blue-green để chuyển toàn bộ traffic sang V2 tức thì và chuyển ngược ngay nếu bản phát hành trục trặc." },
      { en: "Before launch, a team shadow-tests V2 by mirroring real traffic to it, stubbing the payment call so customers are not charged twice.", vi: "Trước khi ra mắt, một đội shadow-test V2 bằng cách nhân bản lưu lượng thật tới nó, stub lời gọi thanh toán để khách không bị tính tiền hai lần." },
    ],
  },
  objectives: [
    { en: "List release-management goals (zero downtime, one version, low cost, test with prod traffic).", vi: "Liệt kê mục tiêu quản lý phát hành (zero downtime, một version, chi phí thấp, test bằng lưu lượng prod)." },
    { en: "Compare recreate, rolling, rolling-with-batch, canary and blue-green strategies.", vi: "So sánh các chiến lược recreate, rolling, rolling-with-batch, canary và blue-green." },
    { en: "Explain when backward compatibility of dependencies is required.", vi: "Giải thích khi nào cần tương thích ngược của các phụ thuộc." },
    { en: "Distinguish A/B testing from canary, and shadow testing from blue-green.", vi: "Phân biệt A/B testing với canary, và shadow testing với blue-green." },
    { en: "Map strategies to GCP: MIGs (maxSurge/maxUnavailable), App Engine traffic splitting, GKE Deployments.", vi: "Ánh xạ chiến lược tới GCP: MIG (maxSurge/maxUnavailable), chia traffic App Engine, Deployment GKE." },
  ],
  keyConcepts: [
    { term: "Recreate", en: "Terminate V1, deploy V2 immediately. DOWNTIME during release; rollback needs another redeploy. Pros: fast, cheap, no extra infra, NO backward-compat needed (only one version live).", vi: "Dừng V1, deploy V2 ngay. CÓ downtime khi phát hành; rollback phải redeploy lại. Ưu: nhanh, rẻ, không thêm hạ tầng, KHÔNG cần tương thích ngược (chỉ một version live)." },
    { term: "Rolling", en: "Update instances in batches (a 'window size', e.g. 5%/one at a time) until all are on V2. Zero downtime, no extra infra, slow. Both versions live → needs backward-compat. Reduces impact of failures.", vi: "Cập nhật instance theo lô ('window size', vd 5%/mỗi lần một instance) tới khi tất cả lên V2. Zero downtime, không thêm hạ tầng, chậm. Cả hai version live → cần tương thích ngược. Giảm ảnh hưởng khi lỗi." },
    { term: "Rolling with additional batch", en: "Like rolling, but FIRST add a batch of new V2 instances. Needs a bit of extra infra, but capacity serving users never drops during the rollout.", vi: "Như rolling, nhưng TRƯỚC tiên thêm một lô instance V2 mới. Cần thêm chút hạ tầng, nhưng công suất phục vụ người dùng không sụt trong lúc triển khai." },
    { term: "Canary", en: "Deploy V2 to a small SUBSET of instances; live traffic hits both V1 and V2. Test; if good, roll out to the rest; if bad, roll back at the canary stage. Zero downtime, no extra infra, both versions live → backward-compat.", vi: "Deploy V2 lên một NHÓM NHỎ instance; lưu lượng thật vào cả V1 và V2. Test; nếu ổn, triển khai phần còn lại; nếu lỗi, rollback ngay ở giai đoạn canary. Zero downtime, không thêm hạ tầng, cả hai version live → cần tương thích ngược." },
    { term: "Blue-green", en: "Build a PARALLEL V2 environment alongside V1; test it; then switch ALL traffic at once. Zero downtime, instant switch, easy rollback. Cons: DOUBLE the infra during release. Both live → backward-compat.", vi: "Dựng môi trường V2 SONG SONG cạnh V1; test nó; rồi chuyển TOÀN BỘ traffic cùng lúc. Zero downtime, chuyển tức thì, rollback dễ. Nhược: GẤP ĐÔI hạ tầng khi phát hành. Cả hai live → cần tương thích ngược." },
    { term: "A/B testing", en: "Route a percentage of USERS to a new feature to see if they like it; keep it if metrics are good, else revert. A corollary of canary, focused on product/feature validation.", vi: "Định tuyến một phần NGƯỜI DÙNG tới tính năng mới để xem họ có thích không; giữ nếu chỉ số tốt, không thì quay lại. Hệ quả của canary, tập trung kiểm chứng sản phẩm/tính năng." },
    { term: "Shadow testing", en: "Parallel V2 like blue-green, but MIRROR real traffic to V2 while only V1 serves users. Tests V2 with real load. Complex — must stub side-effects (e.g. don't double-charge payments).", vi: "V2 song song như blue-green, nhưng NHÂN BẢN lưu lượng thật tới V2 trong khi chỉ V1 phục vụ người dùng. Test V2 với tải thật. Phức tạp — phải stub các side-effect (vd đừng thanh toán hai lần)." },
    { term: "Backward compatibility", en: "When TWO versions are live simultaneously (rolling/canary/blue-green/shadow), shared dependencies (databases/services) must work with BOTH V1 and V2. Recreate avoids this (one version at a time).", vi: "Khi HAI version cùng live (rolling/canary/blue-green/shadow), các phụ thuộc chung (database/dịch vụ) phải hoạt động với CẢ V1 và V2. Recreate tránh điều này (mỗi lúc một version)." },
    { term: "MIG release (maxSurge/maxUnavailable)", en: "MIGs roll out a new instance template via rolling-action start-update. maxSurge = extra instances allowed during update; maxUnavailable = how many may be down. Canary via --canary-version; blue-green is manual (new MIG + adjust LB backends).", vi: "MIG triển khai instance template mới qua rolling-action start-update. maxSurge = số instance thêm cho phép khi cập nhật; maxUnavailable = số có thể không khả dụng. Canary qua --canary-version; blue-green làm thủ công (MIG mới + chỉnh backend LB)." },
    { term: "App Engine & GKE releases", en: "App Engine: gcloud app deploy (shift all), --no-promote (deploy without traffic), set-traffic --splits (A/B), --migrate (gradual). GKE: Deployment strategy RollingUpdate/Recreate (maxSurge/maxUnavailable); canary/blue-green via Istio/Anthos Service Mesh or Spinnaker.", vi: "App Engine: gcloud app deploy (chuyển hết), --no-promote (deploy không chuyển traffic), set-traffic --splits (A/B), --migrate (dần dần). GKE: strategy Deployment RollingUpdate/Recreate (maxSurge/maxUnavailable); canary/blue-green qua Istio/Anthos Service Mesh hoặc Spinnaker." },
  ],
  handsOn: [
    { en: "Rolling update of a Managed Instance Group to a new template (control surge/unavailable).", vi: "Rolling update một Managed Instance Group sang template mới (điều khiển surge/unavailable).", cmd: "gcloud compute instance-groups managed rolling-action start-update my-mig --version=template=v2-template --max-surge=3 --max-unavailable=0 --region=us-central1" },
    { en: "Canary release on a MIG: send 10% to V2.", vi: "Canary trên MIG: đưa 10% sang V2.", cmd: "gcloud compute instance-groups managed rolling-action start-update my-mig --version=template=v1-template --canary-version=template=v2-template,target-size=10% --region=us-central1" },
    { en: "App Engine: deploy V2 without shifting traffic, then split 50/50 (A/B).", vi: "App Engine: deploy V2 không chuyển traffic, rồi chia 50/50 (A/B).", cmd: "gcloud app deploy --no-promote\ngcloud app services set-traffic default --splits=v2=0.5,v1=0.5" },
    { en: "GKE: set a Deployment to RollingUpdate with surge/unavailable controls.", vi: "GKE: đặt Deployment sang RollingUpdate với điều khiển surge/unavailable.", cmd: "# deployment.yaml\nspec:\n  strategy:\n    type: RollingUpdate\n    rollingUpdate:\n      maxSurge: 1\n      maxUnavailable: 0" },
  ],
  examTips: [
    { en: "Keyword → strategy: 'instant switch + easy rollback, extra cost' = blue-green; 'small subset, test live traffic' = canary; 'batches, no extra infra, slow' = rolling; 'downtime OK, cheapest' = recreate; 'no capacity drop during rolling' = rolling with additional batch.", vi: "Từ khoá → chiến lược: 'chuyển tức thì + rollback dễ, tốn thêm' = blue-green; 'nhóm nhỏ, test lưu lượng thật' = canary; 'theo lô, không thêm hạ tầng, chậm' = rolling; 'chấp nhận downtime, rẻ nhất' = recreate; 'không sụt công suất khi rolling' = rolling with additional batch." },
    { en: "Backward compatibility is required whenever two versions run at once (rolling/canary/blue-green/shadow). Recreate is the only one that doesn't need it.", vi: "Tương thích ngược là bắt buộc khi hai version cùng chạy (rolling/canary/blue-green/shadow). Recreate là cái duy nhất không cần." },
    { en: "A/B testing = validate a feature with real USERS (a canary corollary). Shadow testing = mirror traffic to V2 without serving it; needs stubbing of side-effects (no double payments).", vi: "A/B testing = kiểm chứng tính năng với NGƯỜI DÙNG thật (hệ quả của canary). Shadow testing = nhân bản traffic tới V2 mà không phục vụ; cần stub side-effect (không thanh toán hai lần)." },
    { en: "GCP mappings: MIG = maxSurge/maxUnavailable + canary-version; App Engine = --no-promote + traffic splits/--migrate; GKE = RollingUpdate/Recreate, canary/blue-green via Istio/Anthos Service Mesh or Spinnaker.", vi: "Ánh xạ GCP: MIG = maxSurge/maxUnavailable + canary-version; App Engine = --no-promote + chia traffic/--migrate; GKE = RollingUpdate/Recreate, canary/blue-green qua Istio/Anthos Service Mesh hoặc Spinnaker." },
  ],
  mindmap: {
    en: `# Release Management
## Goals
- Zero downtime
- One version live
- Minimize cost/infra
- Test with prod traffic
## Best practices
- Small incremental changes
- Automate
## Strategies
- Recreate
  - Downtime, cheap, no extra infra
  - No backward-compat needed
- Rolling
  - Batches/window, zero downtime
  - No extra infra, slow
  - Backward-compat needed
- Rolling + additional batch
  - Add new instances first
  - No capacity drop
- Canary
  - V2 to subset, test live
  - Then full rollout / rollback
- Blue-green
  - Parallel V2, instant switch
  - Easy rollback, DOUBLE infra
## Testing approaches
- A/B testing: % of users, feature validation
- Shadow testing: mirror traffic to V2
  - Real load, but complex, stub side-effects
## Backward compatibility
- Needed when 2 versions live at once
## GCP mappings
- MIG: rolling-action start-update
  - maxSurge / maxUnavailable
  - canary-version, target-size %
  - blue-green = manual (new MIG + LB)
- App Engine: deploy / --no-promote / splits / --migrate
- GKE: RollingUpdate / Recreate
  - canary/blue-green via Istio/Anthos Mesh or Spinnaker`,
    vi: `# Quản lý phát hành
## Mục tiêu
- Zero downtime
- Một version live
- Giảm chi phí/hạ tầng
- Test với lưu lượng production
## Thực hành tốt
- Thay đổi nhỏ tăng dần
- Tự động hoá
## Chiến lược
- Recreate
  - Downtime, rẻ, không thêm hạ tầng
  - Không cần tương thích ngược
- Rolling
  - Theo lô/window, zero downtime
  - Không thêm hạ tầng, chậm
  - Cần tương thích ngược
- Rolling + lô thêm
  - Thêm instance mới trước
  - Không sụt công suất
- Canary
  - V2 lên nhóm nhỏ, test lưu lượng thật
  - Rồi triển khai toàn bộ / rollback
- Blue-green
  - V2 song song, chuyển tức thì
  - Rollback dễ, GẤP ĐÔI hạ tầng
## Cách test
- A/B testing: % người dùng, kiểm chứng tính năng
- Shadow testing: nhân bản traffic tới V2
  - Tải thật, nhưng phức tạp, stub side-effect
## Tương thích ngược
- Cần khi 2 version cùng live
## Ánh xạ GCP
- MIG: rolling-action start-update
  - maxSurge / maxUnavailable
  - canary-version, target-size %
  - blue-green = thủ công (MIG mới + LB)
- App Engine: deploy / --no-promote / splits / --migrate
- GKE: RollingUpdate / Recreate
  - canary/blue-green qua Istio/Anthos Mesh hoặc Spinnaker`,
  },
  comparison: {
    title: { en: "Deployment Strategies Compared", vi: "So sánh các chiến lược triển khai" },
    columns: [
      { en: "Strategy", vi: "Chiến lược" },
      { en: "Downtime", vi: "Downtime" },
      { en: "Extra infra", vi: "Hạ tầng thêm" },
      { en: "Backward-compat?", vi: "Cần tương thích ngược?" },
      { en: "Notes", vi: "Lưu ý" },
    ],
    rows: [
      { cells: [{ en: "Recreate", vi: "Recreate" }, { en: "Yes (app down)", vi: "Có (app sập)" }, { en: "None", vi: "Không" }, { en: "No (one version)", vi: "Không (một version)" }, { en: "Fastest, cheapest; rollback = redeploy", vi: "Nhanh nhất, rẻ nhất; rollback = redeploy" }] },
      { cells: [{ en: "Rolling", vi: "Rolling" }, { en: "Zero", vi: "Không" }, { en: "None", vi: "Không" }, { en: "Yes", vi: "Có" }, { en: "Batch by window size; slow; needs automation", vi: "Theo window size; chậm; cần tự động hoá" }] },
      { cells: [{ en: "Rolling + batch", vi: "Rolling + lô thêm" }, { en: "Zero", vi: "Không" }, { en: "A little", vi: "Một chút" }, { en: "Yes", vi: "Có" }, { en: "No capacity drop during rollout", vi: "Không sụt công suất khi triển khai" }] },
      { cells: [{ en: "Canary", vi: "Canary" }, { en: "Zero", vi: "Không" }, { en: "None", vi: "Không" }, { en: "Yes", vi: "Có" }, { en: "Test V2 on a subset of live traffic first", vi: "Test V2 trên một phần lưu lượng thật trước" }] },
      { cells: [{ en: "Blue-green", vi: "Blue-green" }, { en: "Zero", vi: "Không" }, { en: "Double", vi: "Gấp đôi" }, { en: "Yes", vi: "Có" }, { en: "Instant switch, easy rollback, costly", vi: "Chuyển tức thì, rollback dễ, tốn kém" }] },
    ],
  },
  quiz: [
    {
      q: { en: "You need zero downtime AND instant rollback, and can afford to run double the infrastructure during release. Which strategy?", vi: "Bạn cần zero downtime VÀ rollback tức thì, và có thể chạy gấp đôi hạ tầng khi phát hành. Chiến lược nào?" },
      options: [
        { en: "Recreate", vi: "Recreate" },
        { en: "Rolling", vi: "Rolling" },
        { en: "Blue-green", vi: "Blue-green" },
        { en: "Canary", vi: "Canary" },
      ],
      answer: 2,
      explain: { en: "Blue-green runs a parallel V2, switches all traffic instantly, and rolls back by switching back — at the cost of doubled infra.", vi: "Blue-green chạy V2 song song, chuyển toàn bộ traffic tức thì, rollback bằng cách chuyển ngược lại — đổi lại gấp đôi hạ tầng." },
    },
    {
      q: { en: "Which strategy does NOT require backward compatibility with shared dependencies?", vi: "Chiến lược nào KHÔNG yêu cầu tương thích ngược với phụ thuộc chung?" },
      options: [
        { en: "Rolling", vi: "Rolling" },
        { en: "Canary", vi: "Canary" },
        { en: "Recreate", vi: "Recreate" },
        { en: "Blue-green", vi: "Blue-green" },
      ],
      answer: 2,
      explain: { en: "Recreate has only one version live at a time, so the database/services only need to match the live version. The others run two versions simultaneously.", vi: "Recreate chỉ một version live tại một thời điểm, nên database/dịch vụ chỉ cần khớp version đang live. Các cái khác chạy hai version cùng lúc." },
    },
    {
      q: { en: "You want to test V2 with REAL production traffic but keep serving users from V1, without affecting them. Which approach?", vi: "Bạn muốn test V2 bằng lưu lượng production THẬT nhưng vẫn phục vụ người dùng từ V1, không ảnh hưởng họ. Cách nào?" },
      options: [
        { en: "Canary", vi: "Canary" },
        { en: "Shadow testing", vi: "Shadow testing" },
        { en: "Recreate", vi: "Recreate" },
        { en: "A/B testing", vi: "A/B testing" },
      ],
      answer: 1,
      explain: { en: "Shadow testing mirrors real traffic to V2 while V1 still serves users. You must stub side-effects (e.g. avoid double payments).", vi: "Shadow testing nhân bản lưu lượng thật tới V2 trong khi V1 vẫn phục vụ người dùng. Phải stub side-effect (vd tránh thanh toán hai lần)." },
    },
    {
      q: { en: "In a Managed Instance Group rolling update, which option ensures full capacity stays available (none down) during the rollout?", vi: "Trong rolling update của Managed Instance Group, tuỳ chọn nào đảm bảo giữ đủ công suất (không cái nào down) khi triển khai?" },
      options: [
        { en: "maxUnavailable = 0", vi: "maxUnavailable = 0" },
        { en: "maxSurge = 0", vi: "maxSurge = 0" },
        { en: "target-size = 100%", vi: "target-size = 100%" },
        { en: "--no-promote", vi: "--no-promote" },
      ],
      answer: 0,
      explain: { en: "maxUnavailable = 0 means no instances may be down during the update, so full capacity is preserved (maxSurge adds temporary extra instances).", vi: "maxUnavailable = 0 nghĩa là không instance nào được down khi cập nhật, nên giữ đủ công suất (maxSurge thêm instance tạm thời)." },
    },
  ],
  flashcards: [
    { front: { en: "Recreate strategy", vi: "Chiến lược recreate" }, back: { en: "Terminate V1, deploy V2 → downtime, cheapest, no backward-compat needed.", vi: "Dừng V1, deploy V2 → có downtime, rẻ nhất, không cần tương thích ngược." } },
    { front: { en: "Rolling vs rolling+batch", vi: "Rolling vs rolling+lô" }, back: { en: "Rolling = update in batches (capacity may dip). +Batch adds new instances first so capacity never drops.", vi: "Rolling = cập nhật theo lô (công suất có thể giảm). +Lô thêm instance mới trước nên công suất không sụt." } },
    { front: { en: "Canary vs A/B testing", vi: "Canary vs A/B testing" }, back: { en: "Canary = test V2 release on a subset of instances. A/B = test a FEATURE on a subset of users.", vi: "Canary = test bản phát hành V2 trên nhóm instance. A/B = test một TÍNH NĂNG trên nhóm người dùng." } },
    { front: { en: "Blue-green key trade-off", vi: "Đánh đổi chính của blue-green" }, back: { en: "Instant switch + easy rollback, BUT doubles infrastructure during release.", vi: "Chuyển tức thì + rollback dễ, NHƯNG gấp đôi hạ tầng khi phát hành." } },
    { front: { en: "When is backward compat needed?", vi: "Khi nào cần tương thích ngược?" }, back: { en: "Whenever two versions are live at once: rolling, canary, blue-green, shadow.", vi: "Khi hai version cùng live: rolling, canary, blue-green, shadow." } },
    { front: { en: "Shadow testing risk", vi: "Rủi ro shadow testing" }, back: { en: "Side-effects: mirrored traffic must be stubbed (e.g. no double charges). Complex.", vi: "Side-effect: lưu lượng nhân bản phải được stub (vd không thanh toán hai lần). Phức tạp." } },
    { front: { en: "App Engine --no-promote", vi: "App Engine --no-promote" }, back: { en: "Deploy V2 without shifting traffic; test, then set-traffic / --migrate.", vi: "Deploy V2 không chuyển traffic; test, rồi set-traffic / --migrate." } },
  ],
};
