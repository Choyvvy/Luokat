
<?php

    $pdo = new PDO(
        "mysql:host=db:3306;dbname=kauppa;charset=utf8mb4",
        "root",
        "root",
    );

    header("Content-Type: accplication/json");

    switch ($_SERVER['REQUEST_METHOD']) {

        case 'GET':

            $sql = "SELECT * FROM tuotteet";

            $stmt = $pdo->query($sql);

            $tuotteet = $stmt->fetchAll(PDO::FETCH_ASSOC);

            echo json_encode($tuotteet);
            break;

        case 'POST':

            $json = file_get_contents('php://input');
            $data = json_decode($json, true);

            if (
                !is_array($data) ||
                !isset($data['nimi'], $data['hinta'])
            ) {
                http_response_code(400);

                echo json_encode([
                    'success' => false,
                    'error' => 'Virheelliset tiedot'
                ]);

                break;
            }

            $stmt = $pdo->prepare(
                "INSERT INTO tuotteet (nimi, hinta)
                 VALUES (:nimi, :hinta)"
            );

            $stmt->execute([
                ':nimi' => $data['nimi'],
                ':hinta' => $data['hinta']
            ]);

            echo json_encode([
                'success' => true
            ]);

            break;

        default:

            http_response_code(405);

            echo json_encode([
                'error' => 'Method not supported'
            ]);

            break;
    }

?>
