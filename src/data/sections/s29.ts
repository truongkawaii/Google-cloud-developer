import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s29: Section = {
  id: "29-encryption-in-google-cloud-with-cloud-kms",
  number: "29",
  group: "security",
  videoCount: 4,
  estMinutes: 28,
  scenarios: [
    { situation: { en: "You need a managed service to create, store, rotate and control the use of cryptographic keys across your GCP services.", vi: "Bạn cần một dịch vụ quản lý để tạo, lưu, xoay và kiểm soát việc dùng khoá mã hoá trên các dịch vụ GCP." }, answer: { en: "Cloud KMS", vi: "Cloud KMS" }, why: { en: "Cloud KMS creates and manages symmetric and asymmetric keys and exposes an encrypt/decrypt/sign API, controlling key use across applications and GCP services.", vi: "Cloud KMS tạo và quản lý khoá đối xứng và bất đối xứng, cung cấp API encrypt/decrypt/sign, kiểm soát việc dùng khoá trong app và dịch vụ GCP." } },
    { situation: { en: "Your team does not want to configure or manage any encryption keys, but data must still be encrypted at rest.", vi: "Đội của bạn không muốn cấu hình hay quản lý khoá mã hoá nào, nhưng dữ liệu vẫn phải được mã hoá at rest." }, answer: { en: "Google-managed key (default)", vi: "Google-managed key (mặc định)" }, why: { en: "Google-managed encryption is the default and needs zero configuration — Google fully owns and rotates the key for you.", vi: "Mã hoá Google-managed là mặc định và không cần cấu hình — Google sở hữu và xoay khoá hộ bạn hoàn toàn." } },
    { situation: { en: "You need to encrypt a large volume of data quickly and the same party encrypts and decrypts it.", vi: "Bạn cần mã hoá lượng lớn dữ liệu nhanh, và cùng một bên vừa mã vừa giải mã." }, answer: { en: "Symmetric encryption", vi: "Mã hoá đối xứng" }, why: { en: "Symmetric encryption uses one key and is fast; the hard part is sharing that single key securely, which is fine when one party owns both ends.", vi: "Mã hoá đối xứng dùng một khoá và nhanh; phần khó là chia sẻ khoá an toàn, nhưng không thành vấn đề khi một bên nắm cả hai đầu." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Encryption in Google Cloud with Cloud KMS",
    vi: "Mã hoá trong Google Cloud với Cloud KMS",
  },
  summary: {
    en: "Data exists in three states: at rest (on a disk, database, backup), in motion / in transit (across the network — into/out of the cloud or within the cloud), and in use (active data in RAM, non-persistent). Defense in depth means encrypting data at rest AND in transit. Two encryption approaches: symmetric (same key to encrypt and decrypt — fast, but securely sharing the key is hard) and asymmetric / public-key (public key encrypts, private key decrypts — e.g. RSA). Cloud KMS (Key Management Service) is the Google Cloud service to create and manage symmetric and asymmetric cryptographic keys and control their use across GCP services. KMS exposes an API to encrypt, decrypt and sign. Keys live inside a key ring; protection levels are software, HSM, single-tenant HSM or external. Three key-ownership options: Google-managed (default, zero config), customer-managed (CMEK, you create/manage the key in KMS) and customer-supplied (CSEK, you bring an on-prem key). Keys are auto-rotated; deleting a key first needs rotation disabled, then the version is scheduled for destruction (30-day default) — lose the key, lose the data.",
    vi: "Dữ liệu tồn tại ở ba trạng thái: at rest (trên đĩa, database, backup), in motion / in transit (đang truyền qua mạng — ra/vào cloud hoặc trong nội bộ cloud), và in use (dữ liệu đang xử lý trong RAM, không bền vững). Defense in depth nghĩa là mã hoá cả dữ liệu at rest VÀ in transit. Hai cách mã hoá: đối xứng (symmetric — dùng cùng một khoá để mã và giải mã — nhanh, nhưng chia sẻ khoá an toàn rất khó) và bất đối xứng / public-key (public key mã hoá, private key giải mã — vd RSA). Cloud KMS (Key Management Service) là dịch vụ Google Cloud để tạo và quản lý khoá mã hoá đối xứng và bất đối xứng và kiểm soát việc dùng chúng trong các dịch vụ GCP. KMS cung cấp API để encrypt, decrypt và sign. Khoá nằm trong key ring; protection level gồm software, HSM, single-tenant HSM hoặc external. Ba lựa chọn sở hữu khoá: Google-managed (mặc định, không cần cấu hình), customer-managed (CMEK, bạn tạo/quản lý khoá trong KMS) và customer-supplied (CSEK, bạn mang khoá on-prem vào). Khoá tự động xoay; muốn xoá khoá phải tắt rotation trước, rồi version mới được lên lịch huỷ (mặc định 30 ngày) — mất khoá là mất dữ liệu.",
  },
  simpleExplain: {
    en: `Imagine your data is treasure. It sits in three places: locked in a chest at home (at rest), being carried down the street in a bag (in transit), or in your hands while you count it (in use). A smart owner locks BOTH the chest AND the bag, never just one.
To lock the treasure you use keys. A symmetric key is like one house key that both locks and unlocks the door fast and easy, but if you hand it to a friend and a thief copies it on the way, you are in trouble. An asymmetric key is like a magic mailbox: anyone can drop a letter in through the public slot, but only you have the little key to open the back and read it.
Cloud KMS is the locksmith service in Google Cloud. It makes your keys, keeps them in a key ring (like a labeled key cabinet), and lets your apps say "please lock this" or "please unlock this." You can let Google hold the keys for you, hold them yourself inside KMS, or bring your own key from home. One scary rule: if a key is destroyed, the treasure it locked is gone forever, so deleting a key is slow and careful on purpose.`,
    vi: `Hãy tưởng tượng dữ liệu của bạn là kho báu. Nó nằm ở ba chỗ: khoá trong rương ở nhà (at rest), được mang trong túi đi ngoài đường (in transit), hoặc đang cầm trên tay khi bạn đếm (in use). Một người chủ khôn ngoan khoá CẢ cái rương LẪN cái túi, không chỉ khoá một thứ.
Để khoá kho báu bạn dùng chìa khoá. Chìa đối xứng giống một chiếc chìa nhà vừa khoá vừa mở rất nhanh gọn, nhưng nếu bạn đưa cho bạn bè mà trên đường bị trộm sao chép thì gay. Chìa bất đối xứng giống một thùng thư thần kỳ: ai cũng có thể bỏ thư vào qua khe công khai, nhưng chỉ mình bạn có chiếc chìa nhỏ để mở phía sau mà đọc.
Cloud KMS là dịch vụ thợ khoá trong Google Cloud. Nó làm chìa cho bạn, cất trong key ring (như tủ chìa có dán nhãn), và cho phép app nói "khoá giúp tôi" hoặc "mở giúp tôi". Bạn có thể để Google giữ chìa hộ, tự giữ trong KMS, hoặc mang chìa nhà của mình vào. Một quy tắc đáng sợ: nếu huỷ chìa thì kho báu nó khoá mất luôn vĩnh viễn, nên việc xoá chìa cố tình làm chậm và cẩn thận.`,
  },
  deepDive: {
    what: {
      en: "Cloud KMS (Key Management Service) is the Google Cloud service that creates, stores, rotates and controls cryptographic keys. It supports both symmetric keys (one key encrypts and decrypts) and asymmetric keys (public key encrypts, private key decrypts, e.g. RSA), and exposes an API to encrypt, decrypt and sign data. Keys live inside a key ring, and you choose a protection level: software, HSM, single-tenant HSM or external. KMS does not store your data — it only manages the keys that protect that data.",
      vi: "Cloud KMS (Key Management Service) la dich vu Google Cloud chuyen tao, luu, xoay va kiem soat khoa ma hoa. No ho tro ca khoa doi xung (mot khoa vua ma vua giai) va khoa bat doi xung (public key ma hoa, private key giai ma, vi du RSA), va cung cap API de encrypt, decrypt va sign du lieu. Khoa nam trong mot key ring, va ban chon protection level: software, HSM, single-tenant HSM hoac external. KMS khong luu du lieu cua ban — no chi quan ly khoa bao ve du lieu do.",
    },
    why: {
      en: "Data must be protected in three states, and defense in depth means encrypting it both at rest and in transit — encrypting only at rest is not enough. Managing keys by hand is risky: a leaked or poorly rotated key can expose everything. Cloud KMS centralizes key creation, rotation, access control (via IAM) and audit logging, so you can prove who used which key when. This lets you meet compliance requirements without building your own crypto infrastructure.",
      vi: "Du lieu phai duoc bao ve o ca ba trang thai, va defense in depth nghia la ma hoa ca at rest lan in transit — chi ma hoa at rest la chua du. Tu tay quan ly khoa rat rui ro: mot khoa bi lo hoac xoay vong kem co the lo het du lieu. Cloud KMS tap trung viec tao khoa, xoay khoa, kiem soat truy cap (qua IAM) va ghi audit log, nen ban chung minh duoc ai dung khoa nao luc nao. Nho do ban dap ung yeu cau compliance ma khong phai tu xay ha tang ma hoa.",
    },
    when: {
      en: "Use a Google-managed key when you do not want to configure anything — it is the zero-config default. Use CMEK (customer-managed key in KMS) when you need control, audit and rotation over the key but still want Google to store it. Use CSEK (customer-supplied key) when policy forces you to bring a key created outside Google. Do not over-engineer: if you have no compliance or control requirement, Google-managed encryption is already on and sufficient.",
      vi: "Dung Google-managed key khi ban khong muon cau hinh gi — day la mac dinh zero-config. Dung CMEK (khoa customer-managed trong KMS) khi ban can kiem soat, audit va xoay vong khoa nhung van muon Google luu ho. Dung CSEK (customer-supplied key) khi chinh sach bat buoc ban mang khoa tao ben ngoai Google vao. Dung lam phuc tap qua muc: neu khong co yeu cau compliance hay kiem soat, ma hoa Google-managed da bat san va du dung.",
    },
    how: {
      en: "Enable the API with gcloud services enable cloudkms.googleapis.com, create a key ring with gcloud kms keyrings create, then a key with gcloud kms keys create --purpose=encryption. Encrypt data via gcloud kms encrypt and decrypt via gcloud kms decrypt, or point a GCP service (like a VM boot disk) at the key as CMEK. To delete safely: disable rotation first, then schedule the key version for destruction (30-day default) — once destroyed, the data it encrypted is unrecoverable.",
      vi: "Bat API bang gcloud services enable cloudkms.googleapis.com, tao key ring bang gcloud kms keyrings create, roi tao khoa bang gcloud kms keys create --purpose=encryption. Ma hoa du lieu qua gcloud kms encrypt va giai ma qua gcloud kms decrypt, hoac tro mot dich vu GCP (nhu boot disk cua VM) vao khoa dang CMEK. De xoa an toan: tat rotation truoc, roi len lich huy version cua khoa (mac dinh 30 ngay) — khi da huy, du lieu nhong ma khong khoi phuc duoc.",
    },
    examples: [
      { en: "An app sends data across the network to a database on another network — encrypt it in transit, because the channel can be intercepted.", vi: "Mot app gui du lieu qua mang toi database o mang khac — ma hoa in transit, vi kenh truyen co the bi nghe len." },
      { en: "Your team does not want to manage keys at all but data must be encrypted at rest — use the Google-managed key (default, zero config).", vi: "Doi cua ban hoan toan khong muon quan ly khoa nhung du lieu phai ma hoa at rest — dung Google-managed key (mac dinh, khong cau hinh)." },
      { en: "Your security team created a key on-premises and you must use it to encrypt GCP data — that is a customer-supplied key (CSEK).", vi: "Doi bao mat tao khoa on-premises va ban phai dung no de ma hoa du lieu GCP — do la customer-supplied key (CSEK)." },
      { en: "You need to audit and rotate the key encrypting a VM boot disk but let Google store it — use a customer-managed key (CMEK) in Cloud KMS.", vi: "Ban can audit va xoay khoa ma hoa boot disk cua VM nhung de Google luu ho — dung customer-managed key (CMEK) trong Cloud KMS." },
      { en: "You want to retire a key: disable its rotation, then schedule the version for destruction — never delete instantly, or you lose the data.", vi: "Ban muon ngung dung mot khoa: tat rotation, roi len lich huy version — dung xoa tuc thi, neu khong se mat du lieu." },
    ],
  },
  objectives: [
    { en: "Identify the three data states: at rest, in motion/in transit, in use.", vi: "Nhận biết ba trạng thái dữ liệu: at rest, in motion/in transit, in use." },
    { en: "Explain defense in depth: encrypt data both at rest and in transit.", vi: "Giải thích defense in depth: mã hoá dữ liệu cả at rest lẫn in transit." },
    { en: "Distinguish symmetric (one key) vs asymmetric / public-key (public + private key) encryption.", vi: "Phân biệt mã hoá đối xứng (một khoá) vs bất đối xứng / public-key (public + private key)." },
    { en: "Describe what Cloud KMS does: create/manage keys, control use, encrypt/decrypt/sign API.", vi: "Mô tả Cloud KMS làm gì: tạo/quản lý khoá, kiểm soát việc dùng, API encrypt/decrypt/sign." },
    { en: "Compare key-ownership options: Google-managed, customer-managed (CMEK), customer-supplied (CSEK).", vi: "So sánh các lựa chọn sở hữu khoá: Google-managed, customer-managed (CMEK), customer-supplied (CSEK)." },
    { en: "Understand key rings, protection levels and the rotate-then-schedule-destruction deletion flow.", vi: "Hiểu key ring, protection level và quy trình xoá: tắt rotation rồi lên lịch huỷ." },
  ],
  keyConcepts: [
    { term: "Data states", en: "At rest (disk/DB/backup), in motion / in transit (across network — into/out of cloud, or within cloud), in use (active in RAM, non-persistent).", vi: "At rest (đĩa/DB/backup), in motion / in transit (qua mạng — ra/vào cloud, hoặc nội bộ cloud), in use (đang dùng trong RAM, không bền vững)." },
    { term: "Defense in depth", en: "First law of security: many layers. Encrypt data at rest AND in transit — encrypting only at rest is NOT enough.", vi: "Quy tắc đầu tiên của bảo mật: nhiều lớp. Mã hoá dữ liệu cả at rest VÀ in transit — chỉ mã hoá at rest là CHƯA đủ." },
    { term: "Symmetric encryption", en: "Same key encrypts and decrypts. Fast. Hard part = choosing a strong algorithm and securely securing + sharing the single key.", vi: "Cùng một khoá để mã và giải mã. Nhanh. Khó ở chỗ chọn thuật toán mạnh và bảo vệ + chia sẻ một khoá duy nhất an toàn." },
    { term: "Asymmetric / public-key encryption", en: "Two related keys: public key encrypts (share with everyone), private key decrypts (keep secret). E.g. RSA. Deriving private from public takes years.", vi: "Hai khoá liên quan: public key mã hoá (chia sẻ cho mọi người), private key giải mã (giữ kín). Vd RSA. Tính private từ public mất nhiều năm." },
    { term: "Cloud KMS", en: "Key Management Service: create/manage symmetric & asymmetric keys, control their use across apps and GCP services, and call an API to encrypt/decrypt/sign.", vi: "Key Management Service: tạo/quản lý khoá đối xứng & bất đối xứng, kiểm soát việc dùng trong app và dịch vụ GCP, và gọi API để encrypt/decrypt/sign." },
    { term: "Key ring", en: "A grouping/container that holds keys. You create a key ring (region or multi-region/global) and create keys inside it.", vi: "Nhóm/container chứa khoá. Bạn tạo key ring (region hoặc multi-region/global) và tạo các khoá bên trong." },
    { term: "Protection level", en: "Where crypto operations run: software, HSM (hardware, shared), single-tenant HSM (dedicated isolated cluster for one customer), or external key manager.", vi: "Nơi thực hiện thao tác mã hoá: software, HSM (phần cứng, dùng chung), single-tenant HSM (cluster phần cứng riêng cho một khách hàng), hoặc external key manager." },
    { term: "Google-managed key", en: "Default. Google fully owns and manages the key — zero configuration. Used when you don't want to worry about keys.", vi: "Mặc định. Google sở hữu và quản lý hoàn toàn — không cần cấu hình. Dùng khi bạn không muốn bận tâm về khoá." },
    { term: "Customer-managed key (CMEK)", en: "You create and manage the key in Cloud KMS and let GCP services use it (e.g. encrypt a VM boot disk).", vi: "Bạn tạo và quản lý khoá trong Cloud KMS và cho dịch vụ GCP dùng nó (vd mã hoá boot disk của VM)." },
    { term: "Customer-supplied key (CSEK)", en: "You bring a key created on-premises (outside Google) and supply it to encrypt your data.", vi: "Bạn mang khoá tạo on-premises (ngoài Google) và cung cấp nó để mã hoá dữ liệu." },
    { term: "Key rotation & deletion", en: "Keys auto-rotate on a period. To delete: first disable rotation, then schedule the key version for destruction (30-day default). Destroyed key = unreadable data forever.", vi: "Khoá tự xoay theo chu kỳ. Để xoá: trước tiên tắt rotation, rồi lên lịch huỷ version (mặc định 30 ngày). Khoá đã huỷ = dữ liệu không đọc được vĩnh viễn." },
  ],
  handsOn: [
    { en: "Enable the Cloud KMS API for the project.", vi: "Bật API Cloud KMS cho project.", cmd: "gcloud services enable cloudkms.googleapis.com" },
    { en: "Create a key ring (global) and a symmetric encryption key with software protection.", vi: "Tạo một key ring (global) và một khoá mã hoá đối xứng với protection level software.", cmd: "gcloud kms keyrings create my-key-ring --location=global\ngcloud kms keys create my-first-kms-key --keyring=my-key-ring --location=global --purpose=encryption" },
    { en: "Encrypt a VM boot/data disk with the CMEK key (Compute Engine → disk → advanced → KMS key).", vi: "Mã hoá boot/data disk của VM bằng khoá CMEK (Compute Engine → disk → advanced → KMS key).", cmd: "gcloud compute instances create demo-vm --zone=us-central1-a \\\n  --boot-disk-kms-key=projects/PROJECT/locations/global/keyRings/my-key-ring/cryptoKeys/my-first-kms-key" },
    { en: "Encrypt and decrypt arbitrary data with the KMS API.", vi: "Mã hoá và giải mã dữ liệu bất kỳ bằng API KMS.", cmd: "gcloud kms encrypt --key=my-first-kms-key --keyring=my-key-ring --location=global \\\n  --plaintext-file=secret.txt --ciphertext-file=secret.enc" },
    { en: "Delete safely: first disable rotation, then schedule the key version for destruction.", vi: "Xoá an toàn: trước tiên tắt rotation, rồi lên lịch huỷ version của khoá.", cmd: "gcloud kms keys versions destroy 1 --key=my-first-kms-key --keyring=my-key-ring --location=global" },
  ],
  examTips: [
    { en: "'Create/manage/rotate cryptographic keys, control their use across GCP services' → Cloud KMS.", vi: "'Tạo/quản lý/xoay khoá mã hoá, kiểm soát việc dùng trong các dịch vụ GCP' → Cloud KMS." },
    { en: "Key ownership keywords: 'no config, Google owns' = Google-managed; 'I create/manage the key in KMS' = customer-managed (CMEK); 'I bring my own on-prem key' = customer-supplied (CSEK).", vi: "Từ khoá sở hữu khoá: 'không cấu hình, Google sở hữu' = Google-managed; 'tôi tạo/quản lý khoá trong KMS' = customer-managed (CMEK); 'tôi mang khoá on-prem của mình' = customer-supplied (CSEK)." },
    { en: "Trap: encrypting only at rest is not enough — defense in depth requires encrypting in transit too.", vi: "Bẫy: chỉ mã hoá at rest là chưa đủ — defense in depth đòi mã hoá cả in transit." },
    { en: "Symmetric = one key (sharing it securely is the hard part); asymmetric = public key encrypts + private key decrypts (RSA).", vi: "Đối xứng = một khoá (chia sẻ an toàn là phần khó); bất đối xứng = public key mã hoá + private key giải mã (RSA)." },
    { en: "Deletion trap: disable rotation FIRST, then schedule destruction; a destroyed key version means the data it encrypted is lost.", vi: "Bẫy khi xoá: TẮT rotation trước, rồi lên lịch huỷ; version khoá đã huỷ nghĩa là dữ liệu nó mã hoá đã mất." },
  ],
  mindmap: {
    en: `# Encryption & Cloud KMS
## Data states
- At rest (disk/DB/backup)
- In motion / in transit (network)
  - In/out of cloud → very secure
  - Within cloud → lower level OK
- In use (RAM, non-persistent)
## Defense in depth
- Encrypt at rest AND in transit
## Encryption types
- Symmetric: same key, fast, sharing hard
- Asymmetric / public-key
  - Public key encrypts (share)
  - Private key decrypts (secret)
  - RSA
## Cloud KMS
- Create/manage symmetric & asymmetric keys
- Control use across GCP services
- API: encrypt / decrypt / sign
- Key ring → keys
- Protection: software / HSM / single-tenant HSM / external
## Key ownership
- Google-managed: default, zero config
- Customer-managed (CMEK): you manage in KMS
- Customer-supplied (CSEK): bring on-prem key
## Lifecycle
- Auto rotation
- Delete: disable rotation → schedule destroy (30 days)
- Lost key = lost data`,
    vi: `# Mã hoá & Cloud KMS
## Trạng thái dữ liệu
- At rest (đĩa/DB/backup)
- In motion / in transit (mạng)
  - Ra/vào cloud → rất an toàn
  - Trong nội bộ cloud → mức thấp hơn cũng được
- In use (RAM, không bền vững)
## Phòng thủ nhiều lớp
- Mã hoá cả at rest VÀ in transit
## Loại mã hoá
- Đối xứng: cùng một khoá, nhanh, chia sẻ khó
- Bất đối xứng / public-key
  - Public key mã hoá (chia sẻ)
  - Private key giải mã (giữ kín)
  - RSA
## Cloud KMS
- Tạo/quản lý khoá đối xứng & bất đối xứng
- Kiểm soát việc dùng trong các dịch vụ GCP
- API: encrypt / decrypt / sign
- Key ring → khoá
- Protection: software / HSM / single-tenant HSM / external
## Sở hữu khoá
- Google-managed: mặc định, không cấu hình
- Customer-managed (CMEK): bạn quản lý trong KMS
- Customer-supplied (CSEK): mang khoá on-prem
## Vòng đời
- Tự động xoay
- Xoá: tắt rotation → lên lịch huỷ (30 ngày)
- Mất khoá = mất dữ liệu`,
  },
  comparison: {
    title: { en: "Cloud KMS Key Ownership Options", vi: "Các lựa chọn sở hữu khoá Cloud KMS" },
    columns: [
      { en: "Option", vi: "Lựa chọn" },
      { en: "Who creates/owns the key", vi: "Ai tạo/sở hữu khoá" },
      { en: "Where the key lives", vi: "Khoá ở đâu" },
      { en: "Use when", vi: "Dùng khi" },
    ],
    rows: [
      { cells: [{ en: "Google-managed", vi: "Google-managed" }, { en: "Google (fully managed, default)", vi: "Google (quản lý hoàn toàn, mặc định)" }, { en: "Inside Google, hidden from you", vi: "Trong Google, ẩn với bạn" }, { en: "You don't want to manage keys at all (zero config)", vi: "Bạn không muốn quản lý khoá (không cấu hình)" }] },
      { cells: [{ en: "Customer-managed (CMEK)", vi: "Customer-managed (CMEK)" }, { en: "You, in Cloud KMS", vi: "Bạn, trong Cloud KMS" }, { en: "In Cloud KMS (you control rotation, destroy)", vi: "Trong Cloud KMS (bạn kiểm soát rotation, huỷ)" }, { en: "You need control/audit over the key but want KMS to store it", vi: "Bạn cần kiểm soát/audit khoá nhưng muốn KMS lưu hộ" }] },
      { cells: [{ en: "Customer-supplied (CSEK)", vi: "Customer-supplied (CSEK)" }, { en: "You, outside Google (on-prem)", vi: "Bạn, ngoài Google (on-prem)" }, { en: "You supply it; Google doesn't store it permanently", vi: "Bạn cung cấp; Google không lưu lâu dài" }, { en: "You must use your own externally-created key", vi: "Bạn buộc dùng khoá tự tạo bên ngoài" }] },
    ],
  },
  quiz: [
    {
      q: { en: "An application sends data over the network to a database on another network. Which encryption protects this data, and why is it needed?", vi: "Một ứng dụng gửi dữ liệu qua mạng tới database trên mạng khác. Mã hoá nào bảo vệ dữ liệu này, và vì sao cần?" },
      options: [
        { en: "Only encryption at rest is needed", vi: "Chỉ cần mã hoá at rest" },
        { en: "Encryption in transit — someone may intercept the communication channel", vi: "Mã hoá in transit — ai đó có thể nghe lén kênh truyền" },
        { en: "No encryption is needed within a project", vi: "Không cần mã hoá trong một project" },
        { en: "Encryption in use", vi: "Mã hoá in use" },
      ],
      answer: 1,
      explain: { en: "Data crossing the network is in transit; defense in depth requires encrypting it because the channel can be intercepted.", vi: "Dữ liệu qua mạng là in transit; defense in depth yêu cầu mã hoá vì kênh truyền có thể bị nghe lén." },
    },
    {
      q: { en: "You must use a cryptographic key that your security team created on-premises (outside Google). Which key option?", vi: "Bạn buộc dùng một khoá mã hoá do đội bảo mật tạo on-premises (ngoài Google). Lựa chọn khoá nào?" },
      options: [
        { en: "Google-managed key", vi: "Google-managed key" },
        { en: "Customer-managed key (CMEK)", vi: "Customer-managed key (CMEK)" },
        { en: "Customer-supplied key (CSEK)", vi: "Customer-supplied key (CSEK)" },
        { en: "Default service account key", vi: "Khoá service account mặc định" },
      ],
      answer: 2,
      explain: { en: "Bringing a key created outside Google = customer-supplied key (CSEK). CMEK is created and managed inside KMS.", vi: "Mang khoá tạo ngoài Google = customer-supplied key (CSEK). CMEK được tạo và quản lý trong KMS." },
    },
    {
      q: { en: "In asymmetric (public-key) encryption, which statement is correct?", vi: "Trong mã hoá bất đối xứng (public-key), phát biểu nào đúng?" },
      options: [
        { en: "The same key encrypts and decrypts", vi: "Cùng một khoá mã và giải mã" },
        { en: "The public key decrypts, the private key encrypts", vi: "Public key giải mã, private key mã hoá" },
        { en: "The public key encrypts (shareable), the private key decrypts (kept secret)", vi: "Public key mã hoá (chia sẻ được), private key giải mã (giữ kín)" },
        { en: "Both keys must be kept secret", vi: "Cả hai khoá đều phải giữ kín" },
      ],
      answer: 2,
      explain: { en: "Public-key crypto (e.g. RSA): encrypt with the shareable public key, decrypt with the private key you keep secret.", vi: "Public-key (vd RSA): mã hoá bằng public key chia sẻ được, giải mã bằng private key giữ kín." },
    },
    {
      q: { en: "Before you can destroy a Cloud KMS key, what must you do first?", vi: "Trước khi huỷ một khoá Cloud KMS, bạn phải làm gì trước?" },
      options: [
        { en: "Disable the key's rotation period", vi: "Tắt chu kỳ rotation của khoá" },
        { en: "Move it to another key ring", vi: "Chuyển nó sang key ring khác" },
        { en: "Change protection level to HSM", vi: "Đổi protection level sang HSM" },
        { en: "Nothing — keys delete instantly", vi: "Không cần gì — khoá xoá tức thì" },
      ],
      answer: 0,
      explain: { en: "You must disable rotation first, then the key version is scheduled for destruction (30-day default).", vi: "Phải tắt rotation trước, rồi version khoá mới được lên lịch huỷ (mặc định 30 ngày)." },
    },
  ],
  flashcards: [
    { front: { en: "Three data states", vi: "Ba trạng thái dữ liệu" }, back: { en: "At rest, in motion/in transit, in use", vi: "At rest, in motion/in transit, in use" } },
    { front: { en: "Defense in depth re: encryption", vi: "Defense in depth về mã hoá" }, back: { en: "Encrypt data at rest AND in transit (at rest alone is not enough)", vi: "Mã hoá dữ liệu cả at rest VÀ in transit (chỉ at rest là chưa đủ)" } },
    { front: { en: "Symmetric vs asymmetric", vi: "Đối xứng vs bất đối xứng" }, back: { en: "Symmetric = one shared key; asymmetric = public key encrypts + private key decrypts (RSA)", vi: "Đối xứng = một khoá chung; bất đối xứng = public key mã + private key giải (RSA)" } },
    { front: { en: "Service to create/manage crypto keys", vi: "Dịch vụ tạo/quản lý khoá mã hoá" }, back: { en: "Cloud KMS (Key Management Service)", vi: "Cloud KMS (Key Management Service)" } },
    { front: { en: "Google-managed vs CMEK vs CSEK", vi: "Google-managed vs CMEK vs CSEK" }, back: { en: "Google-managed = default/zero config; CMEK = you manage in KMS; CSEK = you bring an on-prem key", vi: "Google-managed = mặc định/không cấu hình; CMEK = bạn quản lý trong KMS; CSEK = bạn mang khoá on-prem" } },
    { front: { en: "KMS protection levels", vi: "Protection level của KMS" }, back: { en: "Software, HSM (shared), single-tenant HSM (dedicated), external", vi: "Software, HSM (dùng chung), single-tenant HSM (riêng), external" } },
    { front: { en: "How to delete a KMS key", vi: "Cách xoá khoá KMS" }, back: { en: "Disable rotation first, then schedule version destruction (30-day default)", vi: "Tắt rotation trước, rồi lên lịch huỷ version (mặc định 30 ngày)" } },
  ],
};
