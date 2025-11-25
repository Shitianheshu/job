<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    <title>{{ $album->name }}</title>
    <style>
        @page {
            margin: 15mm;
        }
        body {
            font-family: 'ipaexgothic', sans-serif;
            font-size: 10pt;
            line-height: 1.4;
            color: #333;
        }
        .cover-page {
            text-align: center;
            padding-top: 100px;
        }
        .cover-title {
            font-size: 28pt;
            font-weight: bold;
            margin-bottom: 30px;
            border-bottom: 3px solid #333;
            padding-bottom: 20px;
        }
        .cover-subtitle {
            font-size: 18pt;
            margin-bottom: 15px;
        }
        .cover-info {
            font-size: 12pt;
            margin-top: 50px;
        }
        .cover-text {
            margin-top: 50px;
            font-size: 11pt;
            white-space: pre-wrap;
            text-align: left;
            padding: 20px;
            background: #f9f9f9;
            border: 1px solid #ddd;
        }
        .page-break {
            page-break-after: always;
        }
        .photo-page {
            position: relative;
        }
        .page-header {
            text-align: center;
            font-size: 9pt;
            color: #666;
            margin-bottom: 10px;
            padding-bottom: 5px;
            border-bottom: 1px solid #ddd;
        }
        .page-footer {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            text-align: center;
            font-size: 9pt;
            color: #666;
            padding-top: 5px;
            border-top: 1px solid #ddd;
        }
        .photo-grid {
            display: table;
            width: 100%;
            border-collapse: collapse;
        }
        .photo-row {
            display: table-row;
        }
        .photo-item {
            display: table-cell;
            vertical-align: top;
            padding: 10px;
            border: 1px solid #ddd;
        }
        .photo-image {
            width: 100%;
            height: auto;
            max-height: 200px;
            object-fit: contain;
            border: 1px solid #ccc;
            background: #f5f5f5;
        }
        .photo-info {
            margin-top: 8px;
            font-size: 9pt;
        }
        .photo-date {
            color: #666;
            font-size: 8pt;
            margin-bottom: 3px;
        }
        .photo-title {
            font-weight: bold;
            margin-bottom: 3px;
        }
        .photo-description {
            color: #555;
            font-size: 8pt;
            margin-top: 3px;
            white-space: pre-wrap;
        }
    </style>
</head>
<body>

<!-- Cover Page -->
<div class="cover-page">
    <div class="cover-title">
        写真台帳
    </div>

    <div class="cover-subtitle">
        {{ $album->name }}
    </div>

    @if ($album->construction)
    <div class="cover-info">
        <p>工事名：{{ $album->construction->name }}</p>
    </div>
    @endif

    <div class="cover-info">
        <p>作成日：{{ now()->format('Y年m月d日') }}</p>
        <p>写真枚数：{{ $totalPhotos }}枚</p>
    </div>

    @if ($album->coverText)
    <div class="cover-text">
        {{ $album->coverText }}
    </div>
    @endif

    @if ($album->description)
    <div class="cover-info" style="margin-top: 30px;">
        <p style="text-align: left; padding: 0 20px;">{{ $album->description }}</p>
    </div>
    @endif
</div>

<div class="page-break"></div>

<!-- Photo Pages -->
@foreach ($photoPages as $pageIndex => $photosOnPage)
<div class="photo-page">
    @if ($album->headerText)
    <div class="page-header">
        {{ $album->headerText }}
    </div>
    @endif

    <div class="photo-grid">
        @php
            $photosChunked = array_chunk($photosOnPage, $columnsPerPage);
        @endphp

        @foreach ($photosChunked as $rowPhotos)
        <div class="photo-row">
            @foreach ($rowPhotos as $photo)
            <div class="photo-item" style="width: {{ 100 / $columnsPerPage }}%;">
                @if (isset($photo->fullPath) && file_exists($photo->fullPath))
                <img src="{{ $photo->fullPath }}" class="photo-image" alt="{{ $photo->title }}">
                @else
                <div class="photo-image" style="display: flex; align-items: center; justify-content: center; background: #e0e0e0;">
                    <span style="color: #999;">画像なし</span>
                </div>
                @endif

                <div class="photo-info">
                    @if ($photo->takenAt)
                    <div class="photo-date">
                        撮影日：{{ $photo->takenAt->format('Y年m月d日') }}
                    </div>
                    @endif

                    @if ($photo->title)
                    <div class="photo-title">
                        {{ $photo->title }}
                    </div>
                    @endif

                    @if ($photo->description)
                    <div class="photo-description">
                        {{ $photo->description }}
                    </div>
                    @endif
                </div>
            </div>
            @endforeach

            {{-- Fill remaining cells with empty cells if row is not full --}}
            @for ($i = count($rowPhotos); $i < $columnsPerPage; $i++)
            <div class="photo-item" style="width: {{ 100 / $columnsPerPage }}%;"></div>
            @endfor
        </div>
        @endforeach
    </div>

    @if ($album->footerText)
    <div class="page-footer">
        {{ $album->footerText }} - ページ {{ $pageIndex + 2 }} / {{ count($photoPages) + 1 }}
    </div>
    @else
    <div class="page-footer">
        ページ {{ $pageIndex + 2 }} / {{ count($photoPages) + 1 }}
    </div>
    @endif
</div>

@if (!$loop->last)
<div class="page-break"></div>
@endif
@endforeach

</body>
</html>
