import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s25: Section = {
  id: "25-getting-started-with-kubernetes-storage",
  number: "25",
  group: "kubernetes",
  videoCount: 8,
  estMinutes: 56,
  slideNotes: [
    { topic: { en: "Five reasons persistence matters", vi: "Năm lý do cần lưu bền vững" }, detail: { en: "The slide lists concrete drivers: protect critical data (databases, logs, user files), support stateful apps (databases, message brokers needing stable storage), enable backups for recovery after failures, and provide read-only data shared safely across containers.", vi: "Slide liệt kê các động lực cụ thể: bảo vệ dữ liệu quan trọng (database, log, file người dùng), hỗ trợ ứng dụng stateful (database, message broker cần lưu trữ ổn định), cho phép backup để khôi phục sau sự cố, và cung cấp dữ liệu chỉ-đọc chia sẻ an toàn qua nhiều container." } },
    { topic: { en: "readOnly mount flag for safety", vi: "Cờ readOnly khi mount cho an toàn" }, detail: { en: "When mounting a hostPath like /var/log, the slide marks the volumeMount as readOnly: true so the container cannot modify node files. hostPath also takes a type (e.g. Directory) that K8s validates.", vi: "Khi mount hostPath như /var/log, slide đặt volumeMount readOnly: true để container không sửa được file của node. hostPath còn nhận type (vd Directory) mà K8s kiểm tra." } },
    { topic: { en: "ConfigMap must be in the same namespace", vi: "ConfigMap phải cùng namespace" }, detail: { en: "A ConfigMap volume can only reference a ConfigMap that exists in the same namespace as the pod; similarly the PVC must exist BEFORE the pod is created, otherwise the pod cannot start.", vi: "Volume ConfigMap chỉ tham chiếu được ConfigMap tồn tại trong cùng namespace với pod; tương tự PVC phải tồn tại TRƯỚC khi tạo pod, nếu không pod không khởi động được." } },
    { topic: { en: "PVC is the bridge — pod never talks to PV directly", vi: "PVC là cầu nối — pod không nói trực tiếp với PV" }, detail: { en: "The pod always references a PVC by claimName, never the PV. The PVC acts as the bridge between the pod and the underlying storage, decoupling the workload from the physical disk.", vi: "Pod luôn tham chiếu PVC qua claimName, không bao giờ trực tiếp PV. PVC đóng vai cầu nối giữa pod và lưu trữ nền, tách workload khỏi đĩa vật lý." } },
    { topic: { en: "CSI driver and volumeHandle link to the real disk", vi: "CSI driver và volumeHandle trỏ tới đĩa thật" }, detail: { en: "A static PV uses spec.csi with driver pd.csi.storage.gke.io and a volumeHandle path (projects/.../zones/.../disks/...) plus fsType to bind to a specific pre-created Compute Engine disk.", vi: "PV tĩnh dùng spec.csi với driver pd.csi.storage.gke.io và một volumeHandle (projects/.../zones/.../disks/...) cộng fsType để gắn vào đĩa Compute Engine đã tạo trước cụ thể." } },
    { topic: { en: "Self-service storage removes ticket bottlenecks", vi: "Lưu trữ tự phục vụ bỏ nút thắt ticket" }, detail: { en: "A scenario on the slide: when teams want faster self-service storage without filing tickets, the admin creates a StorageClass once and teams create their own PVCs — eliminating per-disk admin requests.", vi: "Một tình huống trên slide: khi các team muốn lưu trữ tự phục vụ nhanh mà không phải tạo ticket, admin tạo StorageClass một lần và các team tự tạo PVC — loại bỏ yêu cầu admin cho từng đĩa." } },
  ],
  scenarios: [
    { situation: { en: "A database Pod must keep its data even after being rescheduled to another node.", vi: "Một Pod database phải giữ dữ liệu kể cả khi bị dời sang node khác." }, answer: { en: "Persistent storage backed by a PV/PVC", vi: "Lưu trữ bền dựa trên PV/PVC" }, why: { en: "The container filesystem is ephemeral and lost on reschedule. A PV/PVC stores data outside the pod on a managed disk, so it survives rescheduling and restarts.", vi: "Filesystem container là tạm thời và mất khi bị dời. PV/PVC lưu dữ liệu ngoài pod trên đĩa quản lý, nên sống sót qua việc dời và restart." } },
    { situation: { en: "Application logs must survive Pod restarts, not just live inside the container.", vi: "Log ứng dụng phải sống sót qua restart Pod, không chỉ nằm trong container." }, answer: { en: "Write logs to persistent storage (volume)", vi: "Ghi log ra lưu trữ bền (volume)" }, why: { en: "Pod storage is ephemeral, so logs kept only inside the container vanish on restart. Mounting a volume keeps the logs outside the pod lifecycle.", vi: "Lưu trữ Pod là tạm thời, nên log chỉ nằm trong container sẽ biến mất khi restart. Mount một volume giữ log ngoài vòng đời pod." } },
    { situation: { en: "The disk to attach to a Pod is provisioned manually by the platform team in advance.", vi: "Đĩa cần gắn vào Pod được đội nền tảng cấp phát thủ công từ trước." }, answer: { en: "Static provisioning (pre-created disk + PV)", vi: "Cấp phát tĩnh (đĩa + PV tạo trước)" }, why: { en: "When an admin manually creates the disk and a matching PersistentVolume, the developer just creates a PVC that binds to it — this is static provisioning.", vi: "Khi admin tự tạo đĩa và một PersistentVolume khớp, dev chỉ cần tạo PVC bind vào — đây là cấp phát tĩnh." } },
    { situation: { en: "Each new workload should automatically get its own disk without pre-creating anything.", vi: "Mỗi workload mới phải tự động nhận đĩa riêng mà không cần tạo trước gì cả." }, answer: { en: "Dynamic provisioning with a StorageClass", vi: "Cấp phát động với StorageClass" }, why: { en: "With a StorageClass defined, a PVC referencing it triggers Kubernetes to auto-create the disk and PV on demand — no pre-created volumes needed.", vi: "Khi đã định nghĩa StorageClass, một PVC tham chiếu nó khiến Kubernetes tự tạo đĩa và PV theo nhu cầu — không cần volume tạo sẵn." } },
    { situation: { en: "Teams want faster self-service of storage for Pods without filing tickets.", vi: "Các team muốn tự phục vụ lưu trữ cho Pod nhanh hơn mà không phải tạo ticket." }, answer: { en: "Admin creates a StorageClass; teams create PVCs", vi: "Admin tạo StorageClass; các team tự tạo PVC" }, why: { en: "The admin defines a StorageClass once, then any team can create its own PVC to get storage on demand — eliminating per-disk admin requests.", vi: "Admin định nghĩa StorageClass một lần, sau đó team nào cũng tự tạo PVC để có lưu trữ theo nhu cầu — loại bỏ yêu cầu admin cho từng đĩa." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Getting Started with Kubernetes Storage",
    vi: "Bắt đầu với lưu trữ trong Kubernetes",
  },
  summary: {
    en: "Pod storage is ephemeral: data inside a pod disappears when the pod restarts, is rescheduled to another node, or is terminated. Stateful apps (databases like MySQL/MongoDB, message brokers like RabbitMQ/Kafka), logs, user files and shared read-only data all need persistence. Volumes provide storage that lives outside the pod and survives container/pod restarts, and let multiple containers in a pod share data. Common volume use cases: hostPath (mount a node directory), NFS (network file share across nodes), PersistentVolumeClaim (request managed disk) and ConfigMap (provide config as files). Storage can be provisioned two ways: STATIC (admin manually creates the disk + PersistentVolume; developer creates a PVC that binds to it) or DYNAMIC (admin defines only a StorageClass; when a developer creates a PVC referencing it, Kubernetes auto-creates the disk + PV and binds it). PVC and PV bind when their storageClassName matches.",
    vi: "Lưu trữ trong Pod là tạm thời (ephemeral): dữ liệu bên trong Pod biến mất khi Pod restart, bị dời sang node khác, hoặc bị chấm dứt. Ứng dụng stateful (database như MySQL/MongoDB, message broker như RabbitMQ/Kafka), log, file người dùng và dữ liệu chỉ-đọc dùng chung đều cần lưu bền vững. Volume cung cấp bộ nhớ nằm NGOÀI Pod nên sống sót qua restart container/pod, và cho nhiều container trong một Pod chia sẻ dữ liệu. Các use case volume phổ biến: hostPath (mount thư mục trên node), NFS (file share mạng dùng chung qua nhiều node), PersistentVolumeClaim (yêu cầu đĩa do K8s quản lý) và ConfigMap (đưa cấu hình vào dạng file). Có hai cách cấp phát: TĨNH (admin tự tạo đĩa + PersistentVolume; dev tạo PVC để bind vào) hoặc ĐỘNG (admin chỉ định nghĩa StorageClass; khi dev tạo PVC tham chiếu nó, Kubernetes tự tạo đĩa + PV và bind). PVC và PV bind với nhau khi storageClassName khớp.",
  },
  simpleExplain: {
    en: `Imagine a Pod is like a hotel room. Anything you leave in the room gets thrown away the moment you check out (the Pod restarts or moves). So if you keep something important there, like a database or your logs, it just vanishes.

A Volume is like renting a storage locker outside the room. It stays even after you leave the room, and survives forever.

There are two ways to get that locker. STATIC: an admin buys a locker for you in advance, then hands you the key (you fill out a small request slip called a PVC). DYNAMIC: the admin just puts a vending machine in the lobby (a StorageClass); whenever you slide in a request slip, a brand-new locker pops out automatically.

The request slip (PVC) and the locker (PV) only match up when their labels (storageClassName) are the same.`,
    vi: `Hãy tưởng tượng một Pod giống như phòng khách sạn. Mọi thứ bạn để trong phòng sẽ bị vứt đi ngay khi bạn trả phòng (Pod restart hoặc chuyển sang máy khác). Nên nếu bạn cất đồ quan trọng ở đó, như database hay file log, chúng sẽ biến mất.

Volume giống như cái tủ khoá thuê ở bên ngoài phòng. Nó vẫn còn nguyên dù bạn đã rời phòng, và tồn tại mãi.

Có hai cách lấy tủ. TĨNH: người quản lý mua sẵn tủ cho bạn trước, rồi đưa chìa khoá (bạn chỉ điền một phiếu yêu cầu nhỏ gọi là PVC). ĐỘNG: quản lý chỉ đặt một máy bán hàng tự động ở sảnh (StorageClass); mỗi khi bạn nhét phiếu yêu cầu vào, một cái tủ mới toanh tự bật ra.

Phiếu yêu cầu (PVC) và cái tủ (PV) chỉ khớp với nhau khi nhãn (storageClassName) giống nhau.`,
  },
  deepDive: {
    what: {
      en: "Kubernetes storage is the set of abstractions that give pods durable, shareable data instead of the ephemeral container filesystem. A Volume lives outside the container and survives restarts. A PersistentVolume (PV) is a real disk at cluster level, a PersistentVolumeClaim (PVC) is a developer's request for storage, and a StorageClass describes how disks are created on demand.",
      vi: "Storage trong Kubernetes là tập các abstraction cho phép pod có dữ liệu bền và chia sẻ được, thay vì dùng filesystem tạm thời của container. Volume nằm ngoài container và sống sót qua restart. PersistentVolume (PV) là đĩa thật ở cấp cluster, PersistentVolumeClaim (PVC) là yêu cầu lưu trữ của dev, và StorageClass mô tả cách tạo đĩa theo nhu cầu.",
    },
    why: {
      en: "The container filesystem is ephemeral: everything inside a pod vanishes when it restarts, is rescheduled to another node, or terminates. Stateful apps (databases, message brokers), logs and user files would lose their data without persistence. PV/PVC store data on a managed disk outside the pod, so the data survives and can even be shared across containers.",
      vi: "Filesystem container là tạm thời: mọi thứ trong pod biến mất khi pod restart, bị dời sang node khác, hoặc chấm dứt. Ứng dụng stateful (database, message broker), log và file người dùng sẽ mất dữ liệu nếu không lưu bền. PV/PVC lưu dữ liệu trên đĩa quản lý ngoài pod, nên dữ liệu sống sót và còn chia sẻ được giữa các container.",
    },
    when: {
      en: "Use persistent storage whenever data must outlive a pod: databases, logs, uploaded files, shared read-only config. Use STATIC provisioning when an admin pre-creates a disk and PV in advance. Use DYNAMIC provisioning with a StorageClass when each workload should auto-get its own disk. Do NOT use it for purely temporary scratch data, which can stay in an ephemeral or emptyDir volume.",
      vi: "Dùng lưu trữ bền khi dữ liệu phải sống lâu hơn pod: database, log, file upload, config chỉ-đọc dùng chung. Dùng cấp phát TĨNH khi admin tạo trước đĩa và PV. Dùng cấp phát ĐỘNG với StorageClass khi mỗi workload cần tự nhận đĩa riêng. KHÔNG dùng cho dữ liệu nháp thuần tạm thời, loại đó để ở volume ephemeral hoặc emptyDir.",
    },
    how: {
      en: "Static: admin runs gcloud compute disks create, defines a PV with spec.csi pointing to it, then the dev creates a PVC with the SAME storageClassName so it binds. Dynamic: admin defines a StorageClass (provisioner, parameters, reclaimPolicy, volumeBindingMode), then the dev's PVC referencing it makes Kubernetes auto-create the disk + PV. The pod mounts the PVC via spec.volumes.persistentVolumeClaim.claimName and a volumeMounts mountPath.",
      vi: "Tĩnh: admin chạy gcloud compute disks create, định nghĩa PV với spec.csi trỏ tới đĩa, rồi dev tạo PVC với CÙNG storageClassName để bind. Động: admin định nghĩa StorageClass (provisioner, parameters, reclaimPolicy, volumeBindingMode), rồi PVC của dev tham chiếu nó khiến Kubernetes tự tạo đĩa + PV. Pod mount PVC qua spec.volumes.persistentVolumeClaim.claimName và mountPath trong volumeMounts.",
    },
    examples: [
      { en: "A MySQL pod stores its data on a PVC, so when it is rescheduled to another node the database files are still there.", vi: "Một pod MySQL lưu dữ liệu trên PVC, nên khi bị dời sang node khác thì file database vẫn còn nguyên." },
      { en: "An admin pre-creates a 10GB Compute Engine disk and a matching PV with storageClassName manual; the dev's PVC binds to it (static).", vi: "Admin tạo trước đĩa Compute Engine 10GB và một PV khớp với storageClassName manual; PVC của dev bind vào (tĩnh)." },
      { en: "A StorageClass named fast-storage uses provisioner pd.csi.storage.gke.io with type pd-ssd; any PVC referencing it gets a brand-new SSD disk automatically (dynamic).", vi: "StorageClass tên fast-storage dùng provisioner pd.csi.storage.gke.io với type pd-ssd; mọi PVC tham chiếu nó tự nhận một đĩa SSD mới (động)." },
      { en: "A container mounts /var/log from the node read-only via a hostPath volume to read node logs without modifying them.", vi: "Một container mount /var/log từ node ở chế độ read-only qua volume hostPath để đọc log của node mà không sửa được." },
      { en: "reclaimPolicy Retain keeps the disk's data even after the PVC is deleted, useful for recovering a database after an accidental delete.", vi: "reclaimPolicy Retain giữ dữ liệu của đĩa kể cả sau khi xoá PVC, hữu ích để khôi phục database sau khi lỡ xoá." },
    ],
  },
  objectives: [
    { en: "Explain why pod storage is ephemeral and why volumes are needed for persistence.", vi: "Giải thích vì sao lưu trữ Pod là tạm thời và vì sao cần volume để lưu bền vững." },
    { en: "List the main volume use cases: hostPath, NFS, PVC, ConfigMap.", vi: "Liệt kê các use case volume chính: hostPath, NFS, PVC, ConfigMap." },
    { en: "Distinguish Volume, PersistentVolume (PV), PersistentVolumeClaim (PVC) and StorageClass.", vi: "Phân biệt Volume, PersistentVolume (PV), PersistentVolumeClaim (PVC) và StorageClass." },
    { en: "Describe the steps of STATIC provisioning (admin creates disk + PV; dev creates PVC; pod mounts PVC).", vi: "Mô tả các bước cấp phát TĨNH (admin tạo đĩa + PV; dev tạo PVC; pod mount PVC)." },
    { en: "Describe the steps of DYNAMIC provisioning (admin defines StorageClass; PVC triggers auto-creation).", vi: "Mô tả các bước cấp phát ĐỘNG (admin định nghĩa StorageClass; PVC kích hoạt tự tạo)." },
    { en: "Choose the right approach for common storage scenarios.", vi: "Chọn đúng cách tiếp cận cho các tình huống lưu trữ thường gặp." },
  ],
  keyConcepts: [
    { term: "Ephemeral pod storage", en: "Data stored inside a pod is lost when the pod restarts, is rescheduled to another node, or terminates. Don't rely on it for important data.", vi: "Dữ liệu lưu bên trong Pod mất khi Pod restart, bị dời sang node khác, hoặc chấm dứt. Đừng dựa vào nó cho dữ liệu quan trọng." },
    { term: "Volume", en: "Storage attached to a pod that lives outside the pod, survives container/pod restarts, and can be shared by multiple containers in the pod. Declared under spec.volumes and mounted with volumeMounts.", vi: "Bộ nhớ gắn vào Pod nhưng nằm ngoài Pod, sống sót qua restart container/pod, và có thể chia sẻ giữa nhiều container trong Pod. Khai báo ở spec.volumes và mount bằng volumeMounts." },
    { term: "hostPath", en: "Volume type that mounts a file/directory from the node's filesystem into the container (e.g. /var/log). Tied to that specific node.", vi: "Loại volume mount file/thư mục từ filesystem của node vào container (vd /var/log). Gắn với node cụ thể đó." },
    { term: "NFS volume", en: "Network file share accessible from multiple pods across multiple nodes. Configured with the NFS server IP/DNS and a path.", vi: "File share mạng truy cập được từ nhiều Pod trên nhiều node. Cấu hình bằng IP/DNS server NFS và một path." },
    { term: "ConfigMap volume", en: "Mounts configuration values into the container as files, so the app reads config from a path instead of hard-coding it.", vi: "Mount các giá trị cấu hình vào container dạng file, để app đọc cấu hình từ một path thay vì hard-code." },
    { term: "PersistentVolume (PV)", en: "A cluster-level piece of storage with fixed size, access modes and reclaim policy, pointing to a real disk (via spec.csi). Created by the admin in static provisioning.", vi: "Một mảnh lưu trữ ở cấp cluster với dung lượng cố định, access mode và reclaim policy, trỏ tới đĩa thật (qua spec.csi). Admin tạo trong cấp phát tĩnh." },
    { term: "PersistentVolumeClaim (PVC)", en: "A developer's request for storage (size + access mode + storageClassName). Kubernetes binds it to a matching PV; the pod then mounts the PVC.", vi: "Yêu cầu lưu trữ của dev (size + access mode + storageClassName). Kubernetes bind nó với PV phù hợp; sau đó Pod mount PVC." },
    { term: "StorageClass", en: "Defines HOW storage is created dynamically: provisioner (e.g. GCE PD), parameters (type, filesystem), reclaimPolicy (retain/delete) and volumeBindingMode (e.g. WaitForFirstConsumer).", vi: "Định nghĩa CÁCH tạo lưu trữ động: provisioner (vd GCE PD), parameters (type, filesystem), reclaimPolicy (retain/delete) và volumeBindingMode (vd WaitForFirstConsumer)." },
    { term: "Access modes & reclaim policy", en: "accessModes e.g. ReadWriteOnce = one node can read-write. reclaimPolicy Retain keeps data after the PVC is deleted; Delete removes the disk.", vi: "accessModes vd ReadWriteOnce = một node được đọc-ghi. reclaimPolicy Retain giữ dữ liệu sau khi xoá PVC; Delete xoá đĩa." },
  ],
  handsOn: [
    { en: "Static: admin pre-creates a Compute Engine persistent disk, then defines a PersistentVolume pointing to it (spec.csi).", vi: "Tĩnh: admin tạo trước một persistent disk Compute Engine, rồi định nghĩa PersistentVolume trỏ tới nó (spec.csi).", cmd: "gcloud compute disks create static-disk --size=10GB --zone=us-central1-b\n# kind: PersistentVolume, storageClassName: manual, accessModes: [ReadWriteOnce], spec.csi -> static-disk" },
    { en: "Static: developer creates a PVC with the SAME storageClassName (manual) so it binds to the PV; then mounts it in the pod.", vi: "Tĩnh: dev tạo PVC với CÙNG storageClassName (manual) để bind vào PV; rồi mount trong Pod.", cmd: "# PVC: kind: PersistentVolumeClaim, storageClassName: manual, requests.storage: 10Gi\nkubectl apply -f pv.yaml && kubectl apply -f pvc.yaml\nkubectl get pv,pvc" },
    { en: "Dynamic: admin defines a StorageClass (provisioner + parameters + reclaimPolicy + volumeBindingMode).", vi: "Động: admin định nghĩa StorageClass (provisioner + parameters + reclaimPolicy + volumeBindingMode).", cmd: "# kind: StorageClass, name: fast-storage, provisioner: pd.csi.storage.gke.io\n# parameters: { type: pd-ssd }, volumeBindingMode: WaitForFirstConsumer\nkubectl apply -f storageclass.yaml" },
    { en: "Dynamic: developer creates a PVC referencing the StorageClass; Kubernetes auto-creates the disk + PV and binds it.", vi: "Động: dev tạo PVC tham chiếu StorageClass; Kubernetes tự tạo đĩa + PV và bind.", cmd: "# PVC: storageClassName: fast-storage\nkubectl apply -f dynamic-pvc.yaml\nkubectl get pvc,pv   # PV xuat hien tu dong" },
    { en: "Mount a PVC into a pod via spec.volumes.persistentVolumeClaim.claimName and a volumeMounts mountPath.", vi: "Mount PVC vào Pod qua spec.volumes.persistentVolumeClaim.claimName và mountPath trong volumeMounts.", cmd: "# volumes: - name: storage-vol; persistentVolumeClaim: { claimName: static-pvc }\n# volumeMounts: - name: storage-vol; mountPath: /usr/share" },
  ],
  examTips: [
    { en: "Keyword 'admin manually creates the disk + PV' = STATIC provisioning. 'admin only defines a StorageClass, disks auto-created on demand' = DYNAMIC provisioning.", vi: "Từ khoá 'admin tự tạo đĩa + PV' = cấp phát TĨNH. 'admin chỉ định nghĩa StorageClass, đĩa tự tạo theo nhu cầu' = cấp phát ĐỘNG." },
    { en: "PVC binds to a PV only when their storageClassName matches (and size/access modes are satisfied).", vi: "PVC chỉ bind với PV khi storageClassName khớp (và thoả size/access mode)." },
    { en: "'Data must survive pod rescheduling/restart' (database, logs) → persistent storage via PV + PVC, NOT the container filesystem.", vi: "'Dữ liệu phải sống sót khi Pod bị dời/restart' (database, log) → lưu trữ bền qua PV + PVC, KHÔNG dùng filesystem container." },
    { en: "Trap: reclaimPolicy Retain keeps data after PVC delete; Delete destroys the disk. WaitForFirstConsumer delays disk creation until a pod is scheduled.", vi: "Bẫy: reclaimPolicy Retain giữ dữ liệu sau khi xoá PVC; Delete xoá đĩa. WaitForFirstConsumer hoãn tạo đĩa cho tới khi Pod được lập lịch." },
  ],
  mindmap: {
    en: `# Kubernetes Storage
## Why
- Pod storage is ephemeral
  - Lost on restart / reschedule / terminate
- Stateful apps: MySQL, MongoDB, Kafka
- Logs, user files, shared read-only data
## Volumes
- Live outside the pod → survive restarts
- Shared by containers in a pod
- spec.volumes + volumeMounts
### Use cases
- hostPath: node directory (/var/log)
- NFS: network file share, multi-node
- PVC: managed persistent disk
- ConfigMap: config as files
## Static provisioning
- Admin: create disk + PersistentVolume
- Dev: create PVC (matching storageClassName)
- Pod: mount PVC
- PV: capacity, accessModes, reclaimPolicy, spec.csi
## Dynamic provisioning
- Admin: define StorageClass only
  - provisioner, parameters
  - reclaimPolicy: retain/delete
  - volumeBindingMode: WaitForFirstConsumer
- Dev: PVC -> StorageClass
- K8s auto-creates disk + PV + binds`,
    vi: `# Lưu trữ Kubernetes
## Vì sao
- Lưu trữ Pod là tạm thời
  - Mất khi restart / dời / chấm dứt
- Ứng dụng stateful: MySQL, MongoDB, Kafka
- Log, file người dùng, dữ liệu chỉ-đọc dùng chung
## Volume
- Nằm ngoài pod → sống sót qua restart
- Chia sẻ giữa các container trong pod
- spec.volumes + volumeMounts
### Use case
- hostPath: thư mục trên node (/var/log)
- NFS: file share mạng, nhiều node
- PVC: persistent disk do K8s quản lý
- ConfigMap: cấu hình dạng file
## Cấp phát tĩnh
- Admin: tạo đĩa + PersistentVolume
- Dev: tạo PVC (storageClassName khớp)
- Pod: mount PVC
- PV: dung lượng, accessModes, reclaimPolicy, spec.csi
## Cấp phát động
- Admin: chỉ định nghĩa StorageClass
  - provisioner, parameters
  - reclaimPolicy: retain/delete
  - volumeBindingMode: WaitForFirstConsumer
- Dev: PVC -> StorageClass
- K8s tự tạo đĩa + PV + bind`,
  },
  quiz: [
    {
      q: { en: "An admin manually creates a Compute Engine persistent disk and a PersistentVolume pointing to it. A developer then creates a PVC that binds to it. What kind of provisioning is this?", vi: "Admin tự tạo persistent disk Compute Engine và một PersistentVolume trỏ tới nó. Sau đó dev tạo PVC bind vào. Đây là kiểu cấp phát nào?" },
      options: [
        { en: "Dynamic provisioning", vi: "Cấp phát động" },
        { en: "Static provisioning", vi: "Cấp phát tĩnh" },
        { en: "Ephemeral provisioning", vi: "Cấp phát tạm thời" },
        { en: "ConfigMap provisioning", vi: "Cấp phát ConfigMap" },
      ],
      answer: 1,
      explain: { en: "Static = admin manually creates the disk and the PV; the developer creates a PVC that binds to the existing PV.", vi: "Tĩnh = admin tự tạo đĩa và PV; dev tạo PVC bind vào PV có sẵn." },
    },
    {
      q: { en: "You want each new workload to automatically get its own disk without the admin pre-creating anything. What should the admin set up?", vi: "Bạn muốn mỗi workload mới tự động nhận một đĩa riêng mà admin không cần tạo trước. Admin nên thiết lập gì?" },
      options: [
        { en: "A PersistentVolume for each workload in advance", vi: "Một PersistentVolume cho mỗi workload từ trước" },
        { en: "A StorageClass (dynamic provisioning)", vi: "Một StorageClass (cấp phát động)" },
        { en: "A hostPath volume", vi: "Một volume hostPath" },
        { en: "A ConfigMap", vi: "Một ConfigMap" },
      ],
      answer: 1,
      explain: { en: "In dynamic provisioning the admin only defines a StorageClass; a PVC referencing it makes Kubernetes auto-create the disk + PV.", vi: "Trong cấp phát động admin chỉ định nghĩa StorageClass; PVC tham chiếu nó khiến Kubernetes tự tạo đĩa + PV." },
    },
    {
      q: { en: "What causes a PersistentVolumeClaim to bind to a particular PersistentVolume?", vi: "Điều gì khiến một PersistentVolumeClaim bind vào một PersistentVolume cụ thể?" },
      options: [
        { en: "Matching pod names", vi: "Tên Pod khớp nhau" },
        { en: "Matching storageClassName (plus satisfied size/access modes)", vi: "storageClassName khớp (cộng thoả size/access mode)" },
        { en: "Matching node names", vi: "Tên node khớp nhau" },
        { en: "They are created in the same namespace only", vi: "Chỉ cần tạo cùng namespace" },
      ],
      answer: 1,
      explain: { en: "Kubernetes binds a PVC to a PV with a matching storageClassName whose capacity/access modes satisfy the claim.", vi: "Kubernetes bind PVC vào PV có storageClassName khớp và dung lượng/access mode thoả yêu cầu." },
    },
    {
      q: { en: "Why can't you store a database's data directly in the container filesystem?", vi: "Vì sao không nên lưu dữ liệu database trực tiếp trong filesystem của container?" },
      options: [
        { en: "Containers cannot write files", vi: "Container không ghi được file" },
        { en: "Pod storage is ephemeral — data is lost on restart/reschedule/terminate", vi: "Lưu trữ Pod là tạm thời — dữ liệu mất khi restart/dời/chấm dứt" },
        { en: "Databases are not supported in Kubernetes", vi: "Database không được hỗ trợ trong Kubernetes" },
        { en: "It would expose data publicly", vi: "Nó sẽ lộ dữ liệu công khai" },
      ],
      answer: 1,
      explain: { en: "Pod/container storage is ephemeral; use a PV + PVC so data survives pod restarts and rescheduling.", vi: "Lưu trữ Pod/container là tạm thời; dùng PV + PVC để dữ liệu sống sót qua restart và dời Pod." },
    },
  ],
  flashcards: [
    { front: { en: "Why is pod storage not enough?", vi: "Vì sao lưu trữ Pod chưa đủ?" }, back: { en: "It's ephemeral — lost on pod restart, reschedule or termination.", vi: "Nó tạm thời — mất khi Pod restart, bị dời hoặc chấm dứt." } },
    { front: { en: "What is a Volume?", vi: "Volume là gì?" }, back: { en: "Storage outside the pod that survives restarts and can be shared by containers in the pod.", vi: "Bộ nhớ ngoài Pod, sống sót qua restart và chia sẻ được giữa các container trong Pod." } },
    { front: { en: "Volume use cases", vi: "Các use case volume" }, back: { en: "hostPath (node dir), NFS (network share), PVC (managed disk), ConfigMap (config as files).", vi: "hostPath (thư mục node), NFS (share mạng), PVC (đĩa quản lý), ConfigMap (config dạng file)." } },
    { front: { en: "PV vs PVC", vi: "PV vs PVC" }, back: { en: "PV = actual storage (admin). PVC = developer's request that binds to a PV.", vi: "PV = lưu trữ thực (admin). PVC = yêu cầu của dev, bind vào PV." } },
    { front: { en: "What is a StorageClass?", vi: "StorageClass là gì?" }, back: { en: "Defines HOW to create storage dynamically: provisioner, parameters, reclaimPolicy, volumeBindingMode.", vi: "Định nghĩa CÁCH tạo lưu trữ động: provisioner, parameters, reclaimPolicy, volumeBindingMode." } },
    { front: { en: "Static vs Dynamic provisioning", vi: "Cấp phát Tĩnh vs Động" }, back: { en: "Static: admin makes disk + PV. Dynamic: admin defines only a StorageClass; PVC auto-creates disk + PV.", vi: "Tĩnh: admin tạo đĩa + PV. Động: admin chỉ định nghĩa StorageClass; PVC tự tạo đĩa + PV." } },
    { front: { en: "reclaimPolicy Retain vs Delete", vi: "reclaimPolicy Retain vs Delete" }, back: { en: "Retain keeps data after PVC is deleted; Delete destroys the disk.", vi: "Retain giữ dữ liệu sau khi xoá PVC; Delete xoá đĩa." } },
  ],
};
