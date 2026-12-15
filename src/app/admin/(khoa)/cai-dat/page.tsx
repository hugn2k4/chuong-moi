import { getStore } from "@/lib/store";
import { TEMPLATE_SECTIONS } from "@/lib/personalize";
import { saveEvent, saveTemplates } from "../../actions";
import MusicField from "@/components/admin/MusicField";
import ImageField from "@/components/admin/ImageField";
import SubmitButton from "@/components/admin/SubmitButton";

const input = "h-11 rounded-xl border border-xanh-nhat bg-white px-3 text-[15px]";
const area = "rounded-xl border border-xanh-nhat bg-white p-3 text-[15px]";

function Field({ label, name, value, hint, type = "text" }: { label: string; name: string; value: string; hint?: string; type?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium">{label}</label>
      <input id={name} name={name} type={type} defaultValue={value} className={input} />
      {hint && <p className="text-xs text-muc-nhat">{hint}</p>}
    </div>
  );
}

export default async function SettingsPage() {
  const store = getStore();
  const [event, templates] = await Promise.all([store.getEvent(), store.getTemplates()]);
  const dirs = [...event.directions, ...Array(Math.max(0, 6 - event.directions.length)).fill({ title: "" })].slice(0, 6);

  return (
    <div className="flex flex-col gap-8">
      <section className="rounded-3xl bg-trang p-6">
        <h1 className="mb-5 font-serif text-3xl">Thông tin buổi lễ</h1>
        <form action={saveEvent} className="flex flex-col gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Ngày (hiện trên thư)" name="dateText" value={event.dateText} hint="Ví dụ: Thứ Bảy, ngày 16 tháng 01 năm 2027 (dấu phẩy để tách thứ và ngày thành 2 dòng)" />
            <Field label="Giờ" name="timeText" value={event.timeText} />
            <Field label="Bắt đầu (cho nút Thêm vào lịch)" name="calendarStart" value={event.calendarStart} type="datetime-local" />
            <Field label="Kết thúc" name="calendarEnd" value={event.calendarEnd} type="datetime-local" />
            <Field label="Địa điểm" name="venue" value={event.venue} />
            <Field label="Trường" name="school" value={event.school} />
            <Field label="Địa chỉ" name="address" value={event.address} />
            <Field label="Số điện thoại" name="phone" value={event.phone} />
          </div>
          <Field label="Link Google Maps" name="mapsUrl" value={event.mapsUrl} />
          <div className="flex flex-col gap-1.5">
            <p className="text-sm font-medium">Sơ đồ trường (hiện riêng, trước các bước đường vào)</p>
            <ImageField name="mapImage" label="Ảnh sơ đồ trường" defaultValue={event.mapImage} />
          </div>
          <div className="flex flex-col gap-1.5">
            <p className="text-sm font-medium">Nhạc nền</p>
            <MusicField name="music" defaultValue={event.music ?? ""} />
          </div>
          <fieldset className="flex flex-col gap-4">
            <legend className="mb-1 text-sm font-medium">Hướng dẫn đường vào (tối đa 6 bước)</legend>
            {dirs.map((d, i) => (
              <div key={i} className="flex flex-col gap-3 border-t border-dashed border-xanh-nhat pt-3">
                <input aria-label={`Bước ${i + 1}`} name={`dir${i}.title`} defaultValue={d.title} placeholder={`Bước ${i + 1}`} className={input} />
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-muc-nhat">Ảnh sơ đồ</span>
                    <ImageField name={`dir${i}.image`} label={`Ảnh sơ đồ bước ${i + 1}`} defaultValue={d.image ?? ""} />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-muc-nhat">Ảnh thực tế</span>
                    <ImageField name={`dir${i}.photo`} label={`Ảnh thực tế bước ${i + 1}`} defaultValue={d.photo ?? ""} />
                  </div>
                </div>
              </div>
            ))}
            <p className="text-xs text-muc-nhat">Mỗi bước có thể có ảnh sơ đồ và ảnh thực tế (hoặc chỉ một trong hai). Ảnh được tự thu nhỏ trước khi tải lên và hiện đầy đủ, không bị cắt.</p>
          </fieldset>
          <SubmitButton>Lưu thông tin buổi lễ</SubmitButton>
        </form>
      </section>

      <section className="rounded-3xl bg-trang p-6">
        <h2 className="mb-1 font-serif text-3xl">Mẫu lời mời theo nhóm</h2>
        <p className="mb-5 text-sm text-muc-nhat">
          Dùng <code>{"{Tu}"}</code>/<code>{"{tu}"}</code> cho cách Hùng xưng, <code>{"{ban}"}</code>/<code>{"{ban_hoa}"}</code> cho người nhận,{" "}
          <code>{"{ten}"}</code> cho tên trên thư, <code>{"{link}"}</code> cho link riêng (trong tin nhắn).
        </p>
        <form action={saveTemplates} className="flex flex-col gap-8">
          {TEMPLATE_SECTIONS.map((g) => (
            <fieldset key={g.key} className="flex flex-col gap-3 border-t border-dashed border-xanh-nhat pt-5">
              <legend className="font-serif text-xl">{g.label}</legend>
              <label className="text-sm font-medium" htmlFor={`${g.key}.headline`}>Câu mời chính</label>
              <input id={`${g.key}.headline`} name={`${g.key}.headline`} defaultValue={templates[g.key].headline} className={input} />
              <label className="text-sm font-medium" htmlFor={`${g.key}.invitation`}>Đoạn thư</label>
              <textarea id={`${g.key}.invitation`} name={`${g.key}.invitation`} rows={4} maxLength={850} defaultValue={templates[g.key].invitation} className={area} />
              <p className="text-xs text-muc-nhat">Nên dưới 600 ký tự để tờ A4 đẹp nhất (tối đa 850, dài hơn 600 chữ sẽ tự nhỏ lại). Hiện tại: {templates[g.key].invitation.length} ký tự.</p>
              <label className="text-sm font-medium" htmlFor={`${g.key}.thanks`}>Lời kết</label>
              <input id={`${g.key}.thanks`} name={`${g.key}.thanks`} defaultValue={templates[g.key].thanks} className={input} />
              <label className="text-sm font-medium" htmlFor={`${g.key}.chat`}>Tin nhắn gửi kèm</label>
              <textarea id={`${g.key}.chat`} name={`${g.key}.chat`} rows={3} defaultValue={templates[g.key].chat} className={area} />
            </fieldset>
          ))}
          <SubmitButton>Lưu mẫu lời mời</SubmitButton>
        </form>
      </section>
    </div>
  );
}
