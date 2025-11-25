#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Markdown設計書をタブ区切り形式（TSV）に変換するスクリプト
"""

import re
import sys

def extract_tables_from_markdown(content: str) -> list:
    """
    Markdownからテーブルを抽出してTSV形式に変換
    """
    tables = []
    lines = content.split('\n')

    i = 0
    current_section = ""

    while i < len(lines):
        line = lines[i].strip()

        # セクション見出しを記録
        if line.startswith('#'):
            current_section = line.lstrip('#').strip()

        # テーブルの開始を検出（| で始まる行）
        if line.startswith('|') and '|' in line:
            table_lines = []
            section_title = current_section

            # テーブルの全行を収集
            while i < len(lines) and lines[i].strip().startswith('|'):
                table_lines.append(lines[i].strip())
                i += 1

            # テーブルをTSVに変換
            if len(table_lines) >= 2:
                tsv_lines = []

                for idx, tline in enumerate(table_lines):
                    # ヘッダー区切り行（|---|---|）をスキップ
                    if idx == 1 and re.match(r'\|[\s\-:|]+\|', tline):
                        continue

                    # パイプで分割してタブに変換
                    cells = [cell.strip() for cell in tline.split('|')]
                    # 最初と最後の空セルを削除
                    cells = [c for c in cells if c]

                    if cells:
                        tsv_lines.append('\t'.join(cells))

                if tsv_lines:
                    tables.append({
                        'section': section_title,
                        'content': '\n'.join(tsv_lines)
                    })
            continue

        i += 1

    return tables


def process_screen_list(file_path: str) -> str:
    """画面一覧を処理"""
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    tables = extract_tables_from_markdown(content)

    output = []
    output.append("=" * 80)
    output.append("画面一覧（screen-list.md）")
    output.append("=" * 80)
    output.append("")

    for table in tables:
        if table['section']:
            output.append(f"## {table['section']}")
            output.append("")
        output.append(table['content'])
        output.append("")
        output.append("-" * 80)
        output.append("")

    return '\n'.join(output)


def process_screen_functions(file_path: str) -> str:
    """画面別機能一覧を処理"""
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    tables = extract_tables_from_markdown(content)

    output = []
    output.append("=" * 80)
    output.append("画面別機能一覧（screen-functions.md）")
    output.append("=" * 80)
    output.append("")

    for table in tables:
        if table['section']:
            output.append(f"## {table['section']}")
            output.append("")
        output.append(table['content'])
        output.append("")
        output.append("-" * 80)
        output.append("")

    return '\n'.join(output)


def process_database_tables(file_path: str) -> str:
    """データベーステーブル定義を処理"""
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    tables = extract_tables_from_markdown(content)

    output = []
    output.append("=" * 80)
    output.append("データベーステーブル定義（database-tables.md）")
    output.append("=" * 80)
    output.append("")

    for table in tables:
        if table['section']:
            output.append(f"## {table['section']}")
            output.append("")
        output.append(table['content'])
        output.append("")
        output.append("-" * 80)
        output.append("")

    return '\n'.join(output)


def process_architecture(file_path: str) -> str:
    """アーキテクチャ仕様書を処理"""
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    tables = extract_tables_from_markdown(content)

    output = []
    output.append("=" * 80)
    output.append("アーキテクチャ仕様書（architecture-specification.md）")
    output.append("=" * 80)
    output.append("")

    for table in tables:
        if table['section']:
            output.append(f"## {table['section']}")
            output.append("")
        output.append(table['content'])
        output.append("")
        output.append("-" * 80)
        output.append("")

    return '\n'.join(output)


def main():
    base_path = "/src/docs/design"

    files = [
        ('screen-list.md', process_screen_list),
        ('screen-functions.md', process_screen_functions),
        ('database-tables.md', process_database_tables),
        ('architecture-specification.md', process_architecture),
    ]

    all_output = []

    for filename, processor in files:
        file_path = f"{base_path}/{filename}"
        try:
            result = processor(file_path)
            all_output.append(result)
            all_output.append("\n\n")
        except Exception as e:
            print(f"Error processing {filename}: {e}", file=sys.stderr)

    # 結果をファイルに出力
    output_path = "/src/docs/design/design-docs-tsv.txt"
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(all_output))

    print(f"変換完了: {output_path}")
    print("\n【使い方】")
    print("1. design-docs-tsv.txt を開く")
    print("2. 必要なセクションをコピー")
    print("3. Googleスプレッドシートに貼り付け")
    print("   → 自動的にタブ区切りで列に分かれます")


if __name__ == '__main__':
    main()
