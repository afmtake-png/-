/**
 * タスク管理アプリ メインロジック
 */

document.addEventListener('DOMContentLoaded', () => {
    // DOM要素の取得
    const taskInput = document.getElementById('task-input');
    const addBtn = document.getElementById('add-btn');
    const taskList = document.getElementById('task-list');
    const emptyMessage = document.getElementById('empty-message');

    /**
     * リストが空かどうかをチェックし、メッセージの表示を切り替える
     */
    const updateEmptyState = () => {
        try {
            if (taskList.children.length === 0) {
                emptyMessage.style.display = 'block';
            } else {
                emptyMessage.style.display = 'none';
            }
        } catch (error) {
            console.error('表示状態の更新中にエラーが発生しました:', error);
        }
    };

    /**
     * 新しいタスクをリストに追加する
     */
    const addTask = () => {
        try {
            const text = taskInput.value.trim();

            // バリデーション: 入力が空の場合は何もしない
            if (text === '') {
                return;
            }

            // タスク要素の作成
            const li = document.createElement('li');
            li.className = 'task-item';
            
            // タスクテキスト部分
            const span = document.createElement('span');
            span.className = 'task-text';
            span.textContent = text;
            
            // 削除ボタン
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.innerHTML = '&times;'; // ×印
            deleteBtn.setAttribute('aria-label', 'タスクを削除');
            
            // 削除イベントの登録
            deleteBtn.addEventListener('click', () => {
                li.remove();
                updateEmptyState();
            });

            // 要素の組み立て
            li.appendChild(span);
            li.appendChild(deleteBtn);
            taskList.appendChild(li);

            // 入力欄をリセット
            taskInput.value = '';
            taskInput.focus();

            // 空状態の更新
            updateEmptyState();

        } catch (error) {
            console.error('タスクの追加中にエラーが発生しました:', error);
            alert('タスクの追加に失敗しました。もう一度お試しください。');
        }
    };

    // クリックイベントの登録
    addBtn.addEventListener('click', addTask);

    // Enterキーでも追加できるように設定
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // 初期状態のチェック
    updateEmptyState();
});
