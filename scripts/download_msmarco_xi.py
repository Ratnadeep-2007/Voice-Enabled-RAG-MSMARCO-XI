"""
Download AI4Bharat MSMARCO-XI Dataset from Hugging Face into a single local folder.
Supports full dataset download (~53 GB), split filtering, per-file retry, and progress tracking.

Usage:
    # Download everything into a single local folder:
    python scripts/download_msmarco_xi.py --local-dir data/MSMARCO-XI

    # Download everything flat into one folder (no train/validation subfolders):
    python scripts/download_msmarco_xi.py --local-dir data/MSMARCO-XI --flat

    # Download validation split only (~5.8 GB):
    python scripts/download_msmarco_xi.py --split validation

    # Download specific languages only:
    python scripts/download_msmarco_xi.py --languages hi ta te bn mr
"""

import os
import sys
import shutil
import argparse
import time
from huggingface_hub import HfApi, hf_hub_download

def format_size(bytes_size: int) -> str:
    for unit in ['B', 'KB', 'MB', 'GB', 'TB']:
        if bytes_size < 1024.0:
            return f"{bytes_size:.2f} {unit}"
        bytes_size /= 1024.0
    return f"{bytes_size:.2f} PB"

def download_file_with_retry(repo_id: str, filename: str, local_dir: str, max_retries: int = 5) -> str:
    for attempt in range(1, max_retries + 1):
        try:
            return hf_hub_download(
                repo_id=repo_id,
                filename=filename,
                repo_type="dataset",
                local_dir=local_dir,
                resume_download=True
            )
        except Exception as err:
            print(f"  [!] Attempt {attempt}/{max_retries} failed for {filename}: {err}")
            if attempt == max_retries:
                raise
            sleep_time = min(attempt * 5, 30)
            print(f"      Retrying in {sleep_time} seconds...")
            time.sleep(sleep_time)

def download_dataset(
    repo_id: str = "ai4bharat/MSMARCO-XI",
    local_dir: str = "data/MSMARCO-XI",
    split: str = "all",
    languages: list = None,
    flat: bool = False
):
    start_time = time.time()
    abs_dir = os.path.abspath(local_dir)
    os.makedirs(abs_dir, exist_ok=True)

    print("=" * 75)
    print(" AI4Bharat MSMARCO-XI Local Single-Folder Downloader")
    print("=" * 75)
    print(f"Repository   : https://huggingface.co/datasets/{repo_id}")
    print(f"Target Dir   : {abs_dir}")
    print(f"Layout       : {'Single Flat Folder' if flat else 'Folder (data/MSMARCO-XI)'}")
    print(f"Split Filter : {split}")
    print(f"Languages    : {', '.join(languages) if languages else 'All Indic languages'}")
    print("=" * 75)

    api = HfApi()
    repo_info = api.repo_info(repo_id=repo_id, repo_type="dataset", files_metadata=True)

    files_to_download = []
    for sibling in repo_info.siblings:
        fname = sibling.rfilename
        # Ignore git internal files
        if fname.startswith(".git"):
            continue

        # Check split filter
        if split == "train" and not fname.startswith("train/"):
            if fname.endswith(".parquet"):
                continue
        elif split == "validation" and not fname.startswith("validation/"):
            if fname.endswith(".parquet"):
                continue

        # Check language filter
        if languages and fname.endswith(".parquet"):
            basename = os.path.basename(fname).lower()
            if not any(basename.startswith(lang.lower()) for lang in languages):
                continue

        files_to_download.append(sibling)

    total_bytes = sum(f.size or 0 for f in files_to_download)
    print(f"\n[+] Selected {len(files_to_download)} files to download (Total: {format_size(total_bytes)})\n")

    for idx, fmeta in enumerate(files_to_download, start=1):
        rel_path = fmeta.rfilename
        file_size = fmeta.size or 0
        dest_filename = os.path.basename(rel_path) if flat else rel_path
        final_dest = os.path.join(abs_dir, dest_filename)

        if os.path.exists(final_dest) and abs(os.path.getsize(final_dest) - file_size) < 1024:
            print(f"[{idx:02d}/{len(files_to_download):02d}] [SKIPPED - DONE] {dest_filename} ({format_size(file_size)})")
            continue

        print(f"[{idx:02d}/{len(files_to_download):02d}] [DOWNLOADING] {rel_path} ({format_size(file_size)}) ...")
        
        downloaded_file = download_file_with_retry(
            repo_id=repo_id,
            filename=rel_path,
            local_dir=abs_dir if not flat else None
        )

        if flat and downloaded_file != final_dest:
            os.makedirs(os.path.dirname(final_dest), exist_ok=True)
            shutil.copy2(downloaded_file, final_dest)
            print(f"  -> Saved to {final_dest}")

    elapsed = time.time() - start_time
    print("\n" + "=" * 75)
    print(" ALL DATASET FILES DOWNLOADED SUCCESSFULLY!")
    print("=" * 75)
    print(f"Folder location: {abs_dir}")
    print(f"Time taken     : {elapsed / 60:.2f} minutes")
    print("=" * 75)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Download MSMARCO-XI dataset into a single folder.")
    parser.add_argument("--repo-id", type=str, default="ai4bharat/MSMARCO-XI", help="Hugging Face repo ID")
    parser.add_argument("--local-dir", type=str, default="data/MSMARCO-XI", help="Destination folder")
    parser.add_argument("--split", type=str, choices=["all", "train", "validation"], default="all", help="Split filter")
    parser.add_argument("--languages", nargs="+", default=None, help="Language codes (e.g. hi ta te bn mr)")
    parser.add_argument("--flat", action="store_true", help="Store all parquet files in a single flat directory")

    args = parser.parse_args()
    download_dataset(
        repo_id=args.repo_id,
        local_dir=args.local_dir,
        split=args.split,
        languages=args.languages,
        flat=args.flat
    )
