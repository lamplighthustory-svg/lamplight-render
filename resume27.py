import json, os, subprocess, time, shutil, sys
# EP27: resume a cloud render whose status poll crashed (network blip): wait, download video_only, mux the mix
GH = r'C:\Program Files\GitHub CLI\gh.EXE'; repo = 'lamplighthustory-svg/lamplight-render'; rid = sys.argv[1]
B = r'E:\youtube\History Channel\Episodes\27-crusades-jerusalem\build'
MIX = B + r'\audio\EP27_mix.wav'
FINAL = r"E:\youtube\History Channel\Final Videos\EP27 - Why Couldn't the Crusaders Keep Jerusalem\EP27_final_v4.mp4"
def view(f):
    for _ in range(20):
        r = subprocess.run([GH, 'run', 'view', rid, '-R', repo, '--json', f], capture_output=True, text=True)
        if r.returncode == 0: return json.loads(r.stdout)[f]
        time.sleep(20)
    sys.exit('gh view keeps failing')
while view('status') != 'completed': time.sleep(30)
c = view('conclusion'); print('conclusion', c, flush=True)
if c != 'success': sys.exit('render FAILED')
dl = os.path.join(B, 'out', 'cloud_resume'); shutil.rmtree(dl, ignore_errors=True); os.makedirs(dl)
for _ in range(6):
    if subprocess.run([GH, 'run', 'download', rid, '-R', repo, '-n', 'video_only', '-D', dl]).returncode == 0: break
    print('download failed, retry', flush=True); shutil.rmtree(dl, ignore_errors=True); os.makedirs(dl); time.sleep(20)
else: sys.exit('download failed')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(dl, 'video_only.mp4'), '-i', MIX, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', FINAL], check=True)
print('FINAL', FINAL, flush=True)
